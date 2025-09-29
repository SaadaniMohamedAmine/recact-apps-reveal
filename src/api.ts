// Api files of endpoints and functions
import { type User } from "./types";

const baseUrl = "http://localhost:8000";

// Get All users
export const getAllUsers = async (): Promise<User[]> => {
  const data = await fetch(`${baseUrl}/users`);
  const users = await data.json();
  return users;
};

// Get One user by name
export const getUserByName = async (name: string): Promise<User> => {
  const response = await fetch(
    `${baseUrl}/users?name=${encodeURIComponent(name)}`
  );
  if (!response.ok) throw new Error("Failed to fetch user");
  const data = await response.json();
  if (data.length === 0) throw new Error("User not found");
  return data[0]; // json-server returns an array for queries
};
