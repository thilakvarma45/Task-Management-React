const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3001/api";

const fetchAPI = async (url, options = {}) => {
  const response = await fetch(`${API_URL}${url}`, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });
  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error || "Request failed");
  }
  return response.json();
};

export const register = (name, email, password) =>
  fetchAPI("/auth/register", {
    method: "POST",
    body: JSON.stringify({ name, email, password }),
  });

export const login = (email, password) =>
  fetchAPI("/auth/login", {
    method: "POST",
    body: JSON.stringify({ email, password }),
  });

export const getTasks = (userId) => fetchAPI(`/tasks/${userId}`);

export const createTask = (userId, text) =>
  fetchAPI(`/tasks/${userId}`, {
    method: "POST",
    body: JSON.stringify({ text }),
  });

export const updateTask = (userId, taskId, updates) =>
  fetchAPI(`/tasks/${userId}/${taskId}`, {
    method: "PUT",
    body: JSON.stringify(updates),
  });

export const deleteTask = (userId, taskId) =>
  fetchAPI(`/tasks/${userId}/${taskId}`, { method: "DELETE" });

