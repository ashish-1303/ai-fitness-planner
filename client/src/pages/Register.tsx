import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import AuthLayout from "../components/auth/AuthLayout";
import RegisterForm from "../components/auth/RegisterForm";

import { registerUser } from "../services/authService";

import { RegisterFormData } from "../validators/authValidator";
import { getErrorMessage } from "../utils/getErrorMessage";

const Register = () => {
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);

  const handleRegister = async (data: RegisterFormData) => {
    try {
      setLoading(true);
      await registerUser(data);
      navigate("/login");
    } catch (error) {
      alert(getErrorMessage(error));
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout title="Create Account" subtitle="Start your fitness journey">
      <RegisterForm loading={loading} onSubmit={handleRegister} />

      <p className="mt-4 text-center text-sm">
        Already have an account?
        <Link to="/login" className="ml-1 text-blue-600">
          Login
        </Link>
      </p>
    </AuthLayout>
  );
};
export default Register;
