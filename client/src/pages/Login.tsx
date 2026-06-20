import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import AuthLayout from "../components/auth/AuthLayout";
import LoginForm from "../components/auth/LoginForm";
import { loginUser } from "../services/authService";
import { LoginFormData } from "../validators/authValidator";
import { useAuth } from "../hooks/useAuth";
import { getErrorMessage } from "../utils/getErrorMessage";

const Login = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [loading, setLoading] = useState(false);
  const handleLogin = async (data: LoginFormData) => {
    try {
      setLoading(true);
      const response = await loginUser(data);
      login(response.data.token, response.data.user);
      navigate("/profile");
    } catch (error) {
      alert(getErrorMessage(error));
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout title="Welcome Back" subtitle="Login to continue">
      <LoginForm loading={loading} onSubmit={handleLogin} />

      <p className="mt-4 text-center text-sm">
        Don't have an account?
        <Link to="/register" className="ml-1 text-blue-600">
          Register
        </Link>
      </p>
    </AuthLayout>
  );
};
export default Login;
