import useAuth from '../features/auth/hooks/useAuth';

function ProfilePage() {
  const { user } = useAuth();

  return (
    <div className="container">
      <h1>Profile</h1>
      {user && (
        <div>
          <p>Name: {user.name}</p>
          <p>Email: {user.email}</p>
        </div>
      )}
    </div>
  );
}

export default ProfilePage;
