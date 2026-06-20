interface CardProps {
  children: React.ReactNode;
}
const Card = ({ children }: CardProps) => {
  return (
    <div className="rounded-xl bg-white p-5 shadow-md">
      {children}
    </div>
  );
};
export default Card;