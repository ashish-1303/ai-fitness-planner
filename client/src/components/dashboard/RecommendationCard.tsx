interface RecommendationCardProps {
  title: string;
  value: string;
}

const RecommendationCard = ({
  title,
  value,
}: RecommendationCardProps) => {
  return (
    <div className="rounded-xl bg-white p-5 shadow">
      <h3 className="text-lg font-semibold">
        {title}
      </h3>

      <p className="mt-2 text-xl font-bold">
        {value}
      </p>
    </div>
  );
};
export default RecommendationCard;