// Api files of endpoints and functions
import {type User} from "./types"

const baseUrl = "http://localhost:8000";

// Get All users
export const getAllUsers = async (): Promise<User[]> => {
  const data = await fetch(`${baseUrl}/users`);
  const users = await data.json();
  return users;
};
