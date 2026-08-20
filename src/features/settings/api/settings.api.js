import axios from "axios";

const API_BASE_URL = "/api/v1/settings";

const getClientTimezone = () => {
  try {
    return Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC";
  } catch (err) {
    return "UTC";
  }
};

export const fetchUserSettings = async () => {
  const response = await axios.get(API_BASE_URL, {
    headers: { "x-timezone": getClientTimezone() },
    withCredentials: true
  });
  return response.data?.data;
};

export const updateUserSettings = async (settingsData) => {
  const response = await axios.put(API_BASE_URL, settingsData, {
    withCredentials: true
  });
  return response.data?.data;
};

export const changeUserPassword = async ({ oldPassword, newPassword }) => {
  const response = await axios.post(
    "/api/v1/user/change-password",
    { oldPassword, newPassword },
    { withCredentials: true }
  );
  return response.data;
};
