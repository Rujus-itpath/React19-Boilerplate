export const selectJobs = (state) => state.jobs?.jobs || [];

export const selectCurrentJob = (state) => state.jobs?.currentJob;

export const selectJobsLoading = (state) => state.jobs?.status === 'loading';

export const selectJobsError = (state) => state.jobs?.error;
