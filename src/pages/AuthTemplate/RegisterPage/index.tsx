import AuthForm from '../../../components/shared/AuthForm';
import { useMutation } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import { register } from '@/api/requests/auth';

const RegisterPage = () => {
  const navigate = useNavigate();

  const mutation = useMutation({
    mutationFn: ({
      firstName,
      lastName,
      email,
      password,
      phoneNumber,
    }: {
      firstName: string;
      lastName: string;
      email: string;
      password: string;
      phoneNumber: string;
    }) => register(firstName, lastName, email, password, phoneNumber),
    onSuccess: (res) => {
      localStorage.setItem("user", JSON.stringify(res));
      navigate('/dashboard');
    },
    onError: (err) => {
      console.error('Register failed', err);
    },
  });

  const handleSubmit = (data: Record<string, string>) => {
    mutation.mutate({
      firstName: data.firstName,
      lastName: data.lastName,
      email: data.email,
      password: data.password,
      phoneNumber: data.phone,
    });
  };

  return (
    <div>
      <AuthForm mode="register" onSubmit={handleSubmit} />
    </div>
  );
};

export default RegisterPage;