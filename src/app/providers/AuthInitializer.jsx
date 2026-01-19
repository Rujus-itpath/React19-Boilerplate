import { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { getCurrentUser } from '../../features/auth/store/auth.slice';

function AuthInitializer({ children }) {
  const dispatch = useDispatch();

  useEffect(() => {
    // Check if token exists in localStorage
    const token = localStorage.getItem('token');
    
    if (token) {
      // If token exists, fetch current user to restore session
      dispatch(getCurrentUser());
    }
  }, [dispatch]);

  return children;
}

export default AuthInitializer;
