// Api files of endpoints and functions
import { type User, type Post } from "./types";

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

// Get one Post based on the id of user
export const getPostsByUserId = async (userId: string): Promise<Post[]> => {
  const res = await fetch(
    `${baseUrl}/posts?userId=${encodeURIComponent(userId)}`
  );
  if (!res.ok) throw new Error("Failed to fetch posts");
  return res.json();
};

// Delete the user
export const deleteUser = async (id: string) => {
  const res = await fetch(`${baseUrl}/users/${id}`, {
    method: "DELETE",
  });
  if (!res.ok) throw new Error("Failed to delete user");
  const data = res.json();
  return data;
};

// Update the user
export const updateUser = async (user: User): Promise<User> => {
  const response = await fetch(`${baseUrl}/users/${user.id}`, {
    method: "PUT", // or PATCH if partial update
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(user),
  });

  if (!response.ok) {
    throw new Error("Failed to update user");
  }

  const updatedUser: User = await response.json();
  return updatedUser;
};

//Get users per page
export const getUsersPage = async ({
  page = 1,
  limit = 3,
}): Promise<User[]> => {
  const res = await fetch(`/api/users?page=${page}&limit=${limit}`);
  if (!res.ok) throw new Error("Failed to fetch users");
  return res.json();
};
