import Select from "../common/Select";
import { GOALS } from "../../utils/constants";
import { Goal } from "../../types/profileTypes";

interface SelectGoalProps {
  value: Goal | "";
  error?: string;
  onChange: (value: Goal) => void;
}
const SelectGoal = ({
  value,
  error,
  onChange,
}: SelectGoalProps) => {
  return (
    <Select
      label="Goal"
      value={value}
      error={error}
      options={GOALS}
      onChange={(e) =>
        onChange(
          e.target.value as Goal
        )
      }
    />
  );
};
export default SelectGoal;