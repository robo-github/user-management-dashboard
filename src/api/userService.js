import api from "./axios";

// These functions isolate our HTTP requests into one place. 
// If our backend URL ever changes, or we swap to a completely different database, 
// we only have to update the code right here instead of digging through React components.
export const getUsers = async () => {
  const response = await api.get("/users");
  return response.data;
};

export const createUser = async (user) => {
  const response = await api.post("/users", user);
  return response.data;
};

export const updateUser = async (id, user) => {
  const response = await api.put(`/users/${id}`, user);
  return response.data;
};

export const deleteUser = async (id) => {
  const response = await api.delete(`/users/${id}`);
  return response.data;
};
