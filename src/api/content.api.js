import api from "./axios";

export async function createContent(payload) {
  const response = await api.post("/content", payload);
  return response.data;
}

export async function getAllContent() {
  const response = await api.get("/content");
  return response.data;
}

export async function updateContent(id, payload) {
  const response = await api.patch(`/content/${id}`, payload);
  return response.data;
}

export async function replaceContent(id, payload) {
  const response = await api.put(`/content/${id}`, payload);
  return response.data;
}

export async function deleteContent(id) {
  const response = await api.delete(`/content/${id}`);
  return response.data;
}

export async function duplicateContent(id) {
  const response = await api.post(`/content/${id}/duplicate`);
  return response.data;
}

export async function fetchContentHistory(id, page = 1, limit = 50) {
  const response = await api.get(`/content/${id}/history`, {
    params: { page, limit }
  });
  return response.data;
}
