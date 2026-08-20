import api from "./axios";

export async function register(userData) {
  const response = await api.post("/user/register", userData);
  return response.data;
}

export async function login(credentials) {
  const response = await api.post("/user/login", credentials);
  return response.data;
}

export async function logout() {
  const response = await api.post("/user/logout");
  return response.data;
}

export async function refreshToken(payload) {
  const response = await api.post("/user/refresh-token", payload);
  return response.data;
}

export async function getCurrentUser() {
  const response = await api.get("/user/current-user");
  return response.data;
}

export async function changePassword(payload) {
  const response = await api.post("/user/change-password", payload);
  return response.data;
}
