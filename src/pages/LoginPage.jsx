import LoginForm from '../features/auth/components/LoginForm';

function LoginPage() {
  return (
    <div className="container">
      <div style={{ maxWidth: '400px', margin: '2rem auto' }}>
        <h1>Login</h1>
        <LoginForm />
      </div>
    </div>
  );
}

export default LoginPage;
