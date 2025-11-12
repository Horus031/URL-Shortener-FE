import AuthForm from "../../../components/shared/AuthForm";
import { useMutation } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import { login } from "@/api/requests/auth";

const LoginPage = () => {
  const navigate = useNavigate();

  const mutation = useMutation({
    mutationFn: ({ email, password }: { email: string; password: string }) =>
      login(email, password),
    onSuccess: (res) => {
      // persist token for api interceptor
      // persist full user object
      localStorage.setItem("user", JSON.stringify(res));

      // (optional) store token separately if your API interceptor reads it
      localStorage.setItem("accessToken", res.accessToken);

      navigate("/dashboard");
    },
    onError: (err) => {
      console.error("Login failed", err);
    },
  });

  const handleSubmit = (data: Record<string, string>) => {
    mutation.mutate({ email: data.email, password: data.password });
  };

  return (
    <div>
      <AuthForm mode="login" onSubmit={handleSubmit} />
    </div>
  );
};

export default LoginPage;
