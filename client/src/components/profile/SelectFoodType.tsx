import Select from "../common/Select";
import { FOOD_TYPES } from "../../utils/constants";
import { foodtype } from "../../types/profileTypes";

interface SelectFoodTypeProps {
  value: foodtype | "";
  error?: string;
  onChange: (value: foodtype) => void;
}
const SelectFoodType = ({
  value,
  error,
  onChange,
}: SelectFoodTypeProps) => {
  return (
    <Select
      label="Food Type"
      value={value}
      error={error}
      options={FOOD_TYPES}
      onChange={(e) =>
        onChange(
          e.target.value as foodtype
        )
      }
    />
  );
};
export default SelectFoodType;