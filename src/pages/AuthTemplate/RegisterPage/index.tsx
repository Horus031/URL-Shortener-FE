
import AuthForm from '../../../components/shared/AuthForm';

const RegisterPage = () => {
  const handleSubmit = (data: Record<string, string>) => {
    // TODO: wire to register API
    console.log('register data', data);
  };

  return (
    <div>
      <AuthForm mode="register" onSubmit={handleSubmit} />
    </div>
  );
};

export default RegisterPage;
