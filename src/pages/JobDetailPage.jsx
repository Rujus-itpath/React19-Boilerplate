import { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchJobById } from '../features/jobs/store/jobs.slice';
import { selectCurrentJob } from '../features/jobs/store/jobs.selectors';
import Loader from '../components/ui/Loader';

function JobDetailPage() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const job = useSelector(selectCurrentJob);

  useEffect(() => {
    dispatch(fetchJobById(id));
  }, [dispatch, id]);

  if (!job) {
    return <Loader />;
  }

  return (
    <div className="container">
      <h1>{job.title}</h1>
      <p>{job.company}</p>
      <p>{job.description}</p>
    </div>
  );
}

export default JobDetailPage;
