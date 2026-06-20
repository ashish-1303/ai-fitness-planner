import { Profile } from "../models/Profile";
import { CreateProfileDTO, UpdateProfileDTO } from "../types/profileTypes";

export const createProfile = async (
  userId: string,
  profileData: CreateProfileDTO
) => {
  const existingProfile = await Profile.findOne({ userId });
  if (existingProfile) {
    throw new Error("Profile already exists!");
  }
  const profile = await Profile.create({
    userId,
    ...profileData,
  });
  return profile;
};
export const getProfile = async (userId: string) => {
  const profile = await Profile.findOne({ userId });
  if (!profile) {
    throw new Error("Profile not found!");
  }
  return profile;
};

export const updateProfile = async (
  userId: string,
  profileData: UpdateProfileDTO
) => {
  const profile =
    await Profile.findOneAndUpdate(
      { userId },
      profileData,
      {
        new: true,
        runValidators: true,
      }
    );
  if (!profile) {
    throw new Error("Profile not found!");
  }
  return profile;
};