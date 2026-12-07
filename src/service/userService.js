import api from "./api";

// GET: mengambil seluruh data pengguna
export const getUsers = async () => {
  const response = await api.get("/users");
  return response.data;
};

// POST: menambahkan pengguna
export const createUser = async (userData) => {
  const response = await api.post("/users", userData);
  return response.data;
};

// PUT: mengganti seluruh data pengguna
export const updateUser = async (id, userData) => {
  const response = await api.put(`/users/${id}`, userData);
  return response.data;
};

// PATCH: mengubah sebagian data pengguna
export const patchUser = async (id, userData) => {
  const response = await api.patch(`/users/${id}`, userData);
  return response.data;
};

// DELETE: menghapus pengguna
export const deleteUser = async (id) => {
  const response = await api.delete(`/users/${id}`);
  return response.data;
};
