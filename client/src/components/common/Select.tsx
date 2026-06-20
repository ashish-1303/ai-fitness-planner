interface SelectProps {
  label: string;
  value: string;
  error?: string;
  options: readonly string[];
  onChange: (e: React.ChangeEvent<HTMLSelectElement>) => void;
}
const Select = ({
  label,
  value,
  options,
  error,
  onChange,
}: SelectProps) => {
  return (
    <div className="w-full">
      <label className="mb-1 block text-sm font-medium text-gray-700">
        {label}
      </label>

      <select
        value={value}
        onChange={onChange}
        className={`
          w-full
          rounded-lg
          border
          px-3
          py-2.5
          outline-none
          focus:border-blue-500
          ${
            error
              ? "border-red-500"
              : "border-gray-300"
          }
        `}
      >
        <option value=""> Select {label} </option>
        {options.map((option) => (
          <option
            key={option}
            value={option}
          >
            {option}
          </option>
        ))}
      </select>
      {error && (
        <p className="mt-1 text-sm text-red-500">
          {error}
        </p>
      )}
    </div>
  );
};
export default Select;