interface SleepCardProps {
  sleepHours: string;
}

const SleepCard = ({
  sleepHours,
}: SleepCardProps) => {
  return (
    <div className="rounded-xl bg-white p-5 shadow">
      <h3 className="mb-2 text-lg font-semibold">
        Sleep Recommendation
      </h3>

      <p className="text-3xl font-bold text-purple-600">
        {sleepHours}
      </p>

      <p className="mt-2 text-sm text-gray-500">
        Maintain a healthy sleep cycle.
      </p>
    </div>
  );
};
export default SleepCard;