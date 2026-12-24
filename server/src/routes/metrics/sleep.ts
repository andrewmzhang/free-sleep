import express, { Request, Response } from 'express';
import { Prisma } from '@prisma/client';
import moment from 'moment-timezone';
import { SleepRecord, sleepRecordSchema } from '../../db/sleepRecordsSchema.js';
import { loadSleepRecords } from '../../db/loadSleepRecords.js';
import { prisma } from '../../db/prisma.js';

const router = express.Router();

// Define query params
interface SleepQuery {
  side?: string;
  startTime?: string;
  endTime?: string;
}


router.get('/sleep', async (req: Request<object, object, object, SleepQuery>, res: Response) => {
  const { startTime, endTime, side } = req.query;
  const query: Prisma.sleep_recordsWhereInput = {
    entered_bed_at: {},
    left_bed_at: {},
  };

  if (side) query.side = side;
  if (startTime) {
    query.left_bed_at = {
      gte: moment(startTime).unix(),
    };
  }
  if (endTime) {
    query.entered_bed_at = {
      lte: moment(endTime).unix(),
    };
  }

  const sleepRecords = await prisma.sleep_records.findMany({
    where: query,
    orderBy: { entered_bed_at: 'asc' },
  });

  const formattedRecords = await loadSleepRecords(sleepRecords);
  res.json(formattedRecords);

});


router.put<
    { id: string },
    any,
    SleepRecord
>('/sleep/:id', async (req, res) => {
  const { id } = req.params;
  const parsedId = parseInt(id, 10);
  if (isNaN(parsedId)) {
    return res.status(400).json({ error: 'Invalid ID' });
  }

  // Fetch the existing record
  const existingRecord = await prisma.sleep_records.findUnique({
    where: { id: parsedId },
  });
  if (!existingRecord) {
    return res.status(404).json({ error: 'Sleep record not found' });
  }
  const [loadedExistingRecord] = await loadSleepRecords([existingRecord]);

  // Validate the request body
  const parsedData = sleepRecordSchema.partial().safeParse(req.body);
  if (!parsedData.success) {
    return res.status(400).json({ error: 'Invalid request body', details: parsedData.error.format() });
  }
  // Convert entered_bed_at and left_bed_at from ISO strings to epoch seconds
  const toEpochSeconds = (iso: string) => Math.floor(new Date(iso).getTime() / 1000);
  const {
    entered_bed_at: enteredIso,
    left_bed_at: leftIso,
    present_intervals: presentIntervals,
    not_present_intervals: notPresentIntervals,
    ...fields
  } = parsedData.data;
  const enteredAt = enteredIso ? toEpochSeconds(enteredIso) : undefined;
  const leftAt = leftIso ? toEpochSeconds(leftIso) : undefined;
  // Intervals are stored as a JSON string of [start, end] epoch-second pairs.
  const toStoredIntervals = (intervals: [string, string][]) =>
    JSON.stringify(intervals.map(([start, end]) => [toEpochSeconds(start), toEpochSeconds(end)]));
  const updatedRecord: Prisma.sleep_recordsUpdateInput = {
    ...fields,
    ...(enteredAt !== undefined && { entered_bed_at: enteredAt }),
    ...(leftAt !== undefined && { left_bed_at: leftAt }),
    ...(presentIntervals && { present_intervals: toStoredIntervals(presentIntervals) }),
    ...(notPresentIntervals && { not_present_intervals: toStoredIntervals(notPresentIntervals) }),
  };

  // Need to recalculate the number of times someone left the bed during the new sleep interval
  if (enteredAt !== undefined && leftAt !== undefined) {
    updatedRecord.sleep_period_seconds = leftAt - enteredAt;

    updatedRecord.times_exited_bed = loadedExistingRecord.not_present_intervals.filter(([start, end]) => {
      return toEpochSeconds(start) >= enteredAt && toEpochSeconds(end) <= leftAt;
    }).length;
  }

  // Update the record in the database
  const dbUpdatedRecord = await prisma.sleep_records.update({
    where: { id: parsedId },
    data: updatedRecord,
  });

  // Load and return the updated record
  const loadedNewRecord = await loadSleepRecords([dbUpdatedRecord]);
  return res.json(loadedNewRecord[0]);
});


router.delete('/sleep/:id', async (req, res) => {
  const { id } = req.params;
  await prisma.sleep_records.delete({ where: { id: parseInt(id, 10) } });
  res.status(204).send();
});


export default router;
