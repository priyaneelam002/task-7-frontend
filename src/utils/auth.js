export const setToken = (key, token) => localStorage.setItem(key, token);
export const getToken = (key) => localStorage.getItem(key);
export const clearToken = () => {
  localStorage.removeItem("accessToken");
  localStorage.removeItem("refreshToken");
};
