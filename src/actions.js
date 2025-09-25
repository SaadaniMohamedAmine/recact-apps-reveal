const baseUrl = "https://jsonplaceholder.typicode.com/users/";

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
