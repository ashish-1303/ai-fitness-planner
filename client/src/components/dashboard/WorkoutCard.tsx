interface WorkoutCardProps {
  workouts: string[];
}

const WorkoutCard = ({
  workouts,
}: WorkoutCardProps) => {
  return (
    <div className="rounded-xl bg-white p-5 shadow">
      <h3 className="mb-4 text-lg font-semibold">
        Workout Plan
      </h3>

      <ul className="space-y-2">
        {workouts.map((workout, index) => (
          <li
            key={index}
            className="rounded-lg bg-blue-50 p-2"
          >
            {workout}
          </li>
        ))}
      </ul>
    </div>
  );
};
export default WorkoutCard;