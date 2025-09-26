const baseUrl = "http://localhost:3001/users";

export const getAllUsers = async () => {
  const res = await fetch(baseUrl);
  const users = await res.json();
  return users;
};

export const getUSerById = async (id) => {
  const res = await fetch(`${baseUrl}/${id}`);
  const user = await res.json();
  return user;
};

export const addNewUser = async (user) => {
  const res = await fetch(baseUrl, {
    method: "POST",
    headers: {
      "content-type": "application/json",
    },
    body: JSON.stringify(user),
  });
  console.log("The user data is:", user);
  const data = await res.json();
  return data;
};

export const deleteUser = async (id) => {
  const res = await fetch(`${baseUrl}/${id}`, {
    method: "DELETE",
    headers: {
      "Content-Type": "application/json",
    },
  });

  if (!res.ok) {
    // Throw error with response text
    const text = await res.text();
    throw new Error(text || `Failed to delete user with id ${id}`);
  }

  // JSON Server returns empty object {} on success
  return { id };
};

// Update User
export const updateUser = async (user) => {
  const { id, name, username, email, country } = user;

  const res = await fetch(`${baseUrl}/${id}`, {
    method: "PATCH", // PATCH updates only the fields you send
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ name, username, email, country }),
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(text || `Failed to update user with id ${id}`);
  }

  const data = await res.json();
  return data;
};
