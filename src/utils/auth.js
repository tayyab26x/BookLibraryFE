// Save JWT tokens in localStorage
export const saveToken = (access, refresh, user = null) => {
  localStorage.setItem("access_token", access);
  localStorage.setItem("refresh_token", refresh);
  if (user) {
    localStorage.setItem("user", JSON.stringify(user));
  }
};

// Get access token
export const getToken = () => {
  return localStorage.getItem("access_token");
};

// Logout: remove all auth info
export const logout = () => {
  localStorage.removeItem("access_token");
  localStorage.removeItem("refresh_token");
  localStorage.removeItem("user");
};
