import { useEffect, useState } from "react";
import Navbar from "../components/common/Navbar";
import Card from "../components/common/Card";
import Loader from "../components/common/Loader";
import ProfileForm from "../components/profile/ProfileForm";
import {
  createProfile,
  getProfile,
  updateProfile,
} from "../services/profileService";
import {
  CreateProfilePayload,
  Profile as ProfileType,
} from "../types/profileTypes";
import { getErrorMessage } from "../utils/getErrorMessage";
import { useNavigate } from "react-router-dom";

const Profile = () => {
  const [loading, setLoading] = useState(false);
  const [profile, setProfile] = useState<ProfileType | null>(null);
  const [fetching, setFetching] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProfile = async () => {
        try {
          const response = await getProfile();
          setProfile(response.data);
        } catch {
          setProfile(null);
        } finally {
          setFetching(false);
        }
      };
    fetchProfile();
  }, []);

  const handleSubmit = async (data: CreateProfilePayload) => {
    try {
      setLoading(true);
      let response;
      if (profile) {
        response = await updateProfile(data);
      } else {
        response = await createProfile(data);
      }
      setProfile(response.data);
      alert("Profile Saved Successfully!");
      navigate("/dashboard");
    } catch (error) {
      alert(getErrorMessage(error));
    } finally {
      setLoading(false);
    }
  };

  if (fetching) {
    return <Loader />;
  }

  return (
    <>
      <Navbar />
      <div className="mx-auto max-w-2xl p-4 sm:p-6">
        <Card>
          <h2 className="mb-5 text-2xl font-bold">
            Profile Details
          </h2>

          <ProfileForm
            loading={loading}
            initialValues={profile || undefined}
            onSubmit={handleSubmit}
          />
        </Card>
      </div>
    </>
  );
};
export default Profile;