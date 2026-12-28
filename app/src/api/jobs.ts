import { getApiClient } from './api';
import { getActiveOrigin } from './serverSelection';
import { Jobs } from '../../../server/src/routes/jobs/jobsSchema.ts';

export * from '../../../server/src/routes/jobs/jobsSchema.ts';


export const postJobs = (jobs: Jobs) => {
  return getApiClient(getActiveOrigin()).post('/jobs', jobs);
};
