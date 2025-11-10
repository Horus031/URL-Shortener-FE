
import AuthForm from '../../../components/shared/AuthForm';

const LoginPage = () => {
  const handleSubmit = (data: Record<string, string>) => {
    // TODO: wire to auth API
    console.log('login data', data);
  };

  return (
    <div>
      <AuthForm mode="login" onSubmit={handleSubmit} />
    </div>
  );
};

export default LoginPage;
