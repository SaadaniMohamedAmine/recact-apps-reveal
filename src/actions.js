const baseUrl =
  "https://my-json-server.typicode.com/SaadaniMohamedAmine/dummy-server/users";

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
  console.log("The user data is:", user)
  const data= await res.json()
  return data
};
