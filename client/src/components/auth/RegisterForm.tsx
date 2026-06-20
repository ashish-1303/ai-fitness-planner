import { useState } from "react";
import Button from "../common/Button";
import Input from "../common/Input";
import { RegisterFormData } from "../../validators/authValidator";

interface RegisterFormProps {
  loading: boolean;
  onSubmit: (data: RegisterFormData) => Promise<void>;
}
const RegisterForm = ({ loading, onSubmit }: RegisterFormProps) => {
  const [formData, setFormData] = useState<RegisterFormData>({
      name: "",
      email: "",
      password: "",
    });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});
    await onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <Input
        label="Name"
        name="name"
        value={formData.name}
        onChange={handleChange}
        error={errors.name}
        placeholder="Enter name"
      />
      <Input
        label="Email"
        type="email"
        name="email"
        value={formData.email}
        onChange={handleChange}
        error={errors.email}
        placeholder="Enter email"
      />
      <Input
        label="Password"
        type="password"
        name="password"
        value={formData.password}
        onChange={handleChange}
        error={errors.password}
        placeholder="Enter password"
      />
      <Button type="submit" loading={loading}>
        Register
      </Button>
    </form>
  );
};
export default RegisterForm;