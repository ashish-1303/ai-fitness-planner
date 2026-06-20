interface CaloriesCardProps {
  calories: number;
}

const CaloriesCard = ({
  calories,
}: CaloriesCardProps) => {
  return (
    <div className="rounded-xl bg-white p-5 shadow">
      <h3 className="mb-2 text-lg font-semibold">
        Daily Calories
      </h3>

      <p className="text-3xl font-bold text-blue-600">
        {calories}
      </p>

      <p className="mt-2 text-sm text-gray-500">
        Recommended calorie intake per day.
      </p>
    </div>
  );
};
export default CaloriesCard;