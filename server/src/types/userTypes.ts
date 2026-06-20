export interface RegisterUserDTO {
  name: string;
  email: string;
  password: string;
}
export interface LoginUserDTO {
  email: string;
  password: string;
}
export interface UserResponseDTO {
  _id: string;
  name: string;
  email: string;
}
export interface AuthResponseDTO {
  token: string;
  user: UserResponseDTO;
}