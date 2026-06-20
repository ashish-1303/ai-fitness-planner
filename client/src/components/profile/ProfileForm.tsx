import { useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import Input from "../common/Input";
import Button from "../common/Button";
import Select from "../common/Select";
import SelectFoodType from "./SelectFoodType";
import SelectGoal from "./SelectGoal";
import { GENDERS } from "../../utils/constants";
import {
  CreateProfilePayload,
  foodtype,
  Gender,
  Goal,
} from "../../types/profileTypes";
import { profileSchema } from "../../validators/profileValidator";

interface ProfileFormProps {
  loading: boolean;
  initialValues?: CreateProfilePayload;
  onSubmit: (data: CreateProfilePayload) => Promise<void>;
}
const ProfileForm = ({
  loading,
  initialValues,
  onSubmit,
}: ProfileFormProps) => {
  const [formData, setFormData] = useState<CreateProfilePayload>({
    age: initialValues?.age ?? 0,
    weight: initialValues?.weight ?? 0,
    gender: initialValues?.gender ?? "Male",
    foodtype: initialValues?.foodtype ?? "Veg",
    goal: initialValues?.goal ?? "Maintain Weight",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const handleInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };
  const handleGenderChange = (e: ChangeEvent<HTMLSelectElement>) => {
    setFormData((prev) => ({
      ...prev,
      gender: e.target.value as Gender,
    }));
  };
  const handleFoodTypeChange = (value: foodtype) => {
    setFormData((prev) => ({
      ...prev,
      foodType: value,
    }));
  };
  const handleGoalChange = (value: Goal) => {
    setFormData((prev) => ({
      ...prev,
      goal: value,
    }));
  };
  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrors({});
    const result = profileSchema.safeParse(formData);
    if (!result.success) {
      const fieldErrors = result.error.flatten().fieldErrors;
      setErrors({
        age: fieldErrors.age?.[0] || "",
        weight: fieldErrors.weight?.[0] || "",
        gender: fieldErrors.gender?.[0] || "",
        foodType: fieldErrors.foodtype?.[0] || "",
        goal: fieldErrors.goal?.[0] || "",
      });
      return;
    }
    await onSubmit(result.data);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <Input
        label="Age"
        name="age"
        type="number"
        value={formData.age}
        onChange={handleInputChange}
        error={errors.age}
      />
      <Input
        label="Weight (kg)"
        name="weight"
        type="number"
        value={formData.weight}
        onChange={handleInputChange}
        error={errors.weight}
      />
      <Select
        label="Gender"
        value={formData.gender}
        options={GENDERS}
        onChange={handleGenderChange}
        error={errors.gender}
      />
      <SelectFoodType
        value={formData.foodtype}
        onChange={handleFoodTypeChange}
        error={errors.foodType}
      />
      <SelectGoal
        value={formData.goal}
        onChange={handleGoalChange}
        error={errors.goal}
      />
      <Button type="submit" loading={loading}>
        Save Profile
      </Button>
    </form>
  );
};
export default ProfileForm;
