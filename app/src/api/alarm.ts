import { getApiClient } from './api';
import { getActiveOrigin } from './serverSelection';
import type { AlarmJob } from '../../../server/src/db/schedulesSchema.ts';


export const postAlarm = (alarmJob: AlarmJob) => {
  return getApiClient(getActiveOrigin()).post('/alarm', alarmJob);
};
