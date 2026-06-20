interface FoodsToEatProps {
  foods: string[];
}

const FoodsToEat = ({
  foods,
}: FoodsToEatProps) => {
  return (
    <div className="rounded-xl bg-white p-5 shadow">
      <h3 className="mb-4 text-lg font-semibold text-green-600">
        Foods To Eat
      </h3>

      <ul className="space-y-2">
        {foods.map((food, index) => (
          <li
            key={index}
            className="rounded-lg bg-green-50 p-2"
          >
            {food}
          </li>
        ))}
      </ul>
    </div>
  );
};
export default FoodsToEat;