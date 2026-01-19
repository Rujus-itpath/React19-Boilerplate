import { useSelector } from 'react-redux';
import { 
  selectUser, 
  selectIsAuthenticated, 
  selectAuthLoading, 
  selectAuthError 
} from '../store/auth.selectors';

function useAuth() {
  const user = useSelector(selectUser);
  const isAuthenticated = useSelector(selectIsAuthenticated);
  const isLoading = useSelector(selectAuthLoading);
  const error = useSelector(selectAuthError);

  return {
    user,
    isAuthenticated,
    isLoading,
    error,
  };
}

export default useAuth;
