import { useSelector } from 'react-redux';
import { selectJobs, selectJobsLoading } from '../store/jobs.selectors';

function useJobs() {
  const jobs = useSelector(selectJobs);
  const isLoading = useSelector(selectJobsLoading);

  return {
    jobs,
    isLoading,
  };
}

export default useJobs;
