import api from "./axios";

export async function publishContent(contentId) {
  const response = await api.post(`/publish/${contentId}`);
  return response.data;
}
