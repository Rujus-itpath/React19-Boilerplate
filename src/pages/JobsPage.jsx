import { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { fetchJobs } from '../features/jobs/store/jobs.slice';
import useJobs from '../features/jobs/hooks/useJobs';
import Loader from '../components/ui/Loader';

function JobsPage() {
  const dispatch = useDispatch();
  const { jobs, isLoading } = useJobs();

  useEffect(() => {
    dispatch(fetchJobs());
  }, [dispatch]);

  if (isLoading) {
    return <Loader />;
  }

  return (
    <div className="container">
      <h1>Jobs</h1>
      {jobs.length === 0 ? (
        <p>No jobs available</p>
      ) : (
        <div>
          {jobs.map((job) => (
            <div key={job.id}>
              <h3>{job.title}</h3>
              <p>{job.company}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default JobsPage;
