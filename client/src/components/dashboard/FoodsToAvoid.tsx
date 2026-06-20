interface FoodsToAvoidProps {
  foods: string[];
}

const FoodsToAvoid = ({
  foods,
}: FoodsToAvoidProps) => {
  return (
    <div className="rounded-xl bg-white p-5 shadow">
      <h3 className="mb-4 text-lg font-semibold text-red-600">
        Foods To Avoid
      </h3>

      <ul className="space-y-2">
        {foods.map((food, index) => (
          <li
            key={index}
            className="rounded-lg bg-red-50 p-2"
          >
            {food}
          </li>
        ))}
      </ul>
    </div>
  );
};
export default FoodsToAvoid;