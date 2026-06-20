import bcrypt from "bcryptjs";
import { User } from "../models/User";
import { generateToken } from "../utils/generateToken";
import {
  RegisterUserDTO,
  AuthResponseDTO,
  LoginUserDTO,
} from "../types/userTypes";

export const registerUser = async (data: RegisterUserDTO) => {
  const { name, email, password } = data;
  const existingUser = await User.findOne({ email });
  if (existingUser) {
    throw new Error("User already exists!");
  }
  const hashedPassword = await bcrypt.hash(password, 10);
  const user = await User.create({
    name,
    email,
    password: hashedPassword,
  });
  return {
    user: {
      _id: user._id.toString(),
      name: user.name,
      email: user.email,
    },
  };
};

export const loginUser = async (
  data: LoginUserDTO
): Promise<AuthResponseDTO> => {
  const {email, password} = data;
  const user = await User.findOne({ email });
  if (!user) {
    throw new Error("Invalid credentials!");
  }
  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) {
    throw new Error("Invalid credentials!");
  }
  const token = generateToken(user._id.toString());
  return {
    token,
    user: {
      _id: user._id.toString(),
      name: user.name,
      email: user.email,
    },
  };
};
