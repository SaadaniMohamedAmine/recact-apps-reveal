const baseUrl = "https://jsonplaceholder.typicode.com/users/";

export const getAllUsers = async () => {
  const res = await fetch(baseUrl);
  const users = await res.json();
  return users;
};
