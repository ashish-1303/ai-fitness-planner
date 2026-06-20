interface WaterIntakeProps {
  waterIntake: string;
}

const WaterIntake = ({
  waterIntake,
}: WaterIntakeProps) => {
  return (
    <div className="rounded-xl bg-white p-5 shadow">
      <h3 className="mb-2 text-lg font-semibold">
        Water Intake
      </h3>

      <p className="text-3xl font-bold text-cyan-600">
        {waterIntake}
      </p>

      <p className="mt-2 text-sm text-gray-500">
        Stay hydrated throughout the day.
      </p>
    </div>
  );
};
export default WaterIntake;