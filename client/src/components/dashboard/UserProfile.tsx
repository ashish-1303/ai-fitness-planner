import { Profile } from "../../types/profileTypes";
interface UserProfileProps {
  profile: Profile;
}

const UserProfile = ({
  profile,
}: UserProfileProps) => {
  return (
    <div className="rounded-xl bg-white p-5 shadow">
      <h2 className="mb-4 text-xl font-bold">
        Profile Summary
      </h2>

      <div className="grid gap-3 sm:grid-cols-2">
        <p>
          <strong>Age:</strong> {profile.age}
        </p>

        <p>
          <strong>Gender:</strong> {profile.gender}
        </p>

        <p>
          <strong>Weight:</strong> {profile.weight} kg
        </p>

        <p>
          <strong>Goal:</strong> {profile.goal}
        </p>

        <p>
          <strong>Food Type:</strong>{" "}
          {profile.foodtype}
        </p>
      </div>
    </div>
  );
};
export default UserProfile;