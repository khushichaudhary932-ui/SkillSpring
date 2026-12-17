const API_URL = "http://localhost:5000/api";

export async function apiRequest(endpoint, options = {}) {
  const token = localStorage.getItem("skillspring_token");

  const response = await fetch(`${API_URL}${endpoint}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options.headers,
    },
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Something went wrong.");
  }

  return data;
}

// AUTHENTICATION APIs

export const registerUser = (userData) =>
  apiRequest("/auth/register", {
    method: "POST",
    body: JSON.stringify(userData),
  });

export const loginUser = (credentials) =>
  apiRequest("/auth/login", {
    method: "POST",
    body: JSON.stringify(credentials),
  });

export const getCurrentUser = () => apiRequest("/auth/me");

// CAREER APIs

export const getCareers = () => apiRequest("/careers");

// ASSESSMENT APIs

export const getAssessment = () => apiRequest("/assessments");

export const saveAssessment = (levels) =>
  apiRequest("/assessments", {
    method: "POST",
    body: JSON.stringify({ levels }),
  });

// LEARNING PROGRESS APIs

export const getLearningProgress = () =>
  apiRequest("/learning");

export const updateSelectedCareer = (selectedCareer) =>
  apiRequest("/learning/career", {
    method: "PUT",
    body: JSON.stringify({ selectedCareer }),
  });

export const updateRoadmapProgress = (completedStages) =>
  apiRequest("/learning/roadmap", {
    method: "PUT",
    body: JSON.stringify({ completedStages }),
  });

// GOALS APIs

export const addLearningGoal = (goal) =>
  apiRequest("/learning/goals", {
    method: "POST",
    body: JSON.stringify(goal),
  });

export const updateLearningGoal = (goalId, completed) =>
  apiRequest(`/learning/goals/${goalId}`, {
    method: "PUT",
    body: JSON.stringify({ completed }),
  });

// PROFILE APIs

export const getProfile = () =>
  apiRequest("/profile");

export const updateProfile = (profile) =>
  apiRequest("/profile", {
    method: "PUT",
    body: JSON.stringify(profile),
  });

// RESOURCES APIs

export const getResources = (career, search = "") => {
  const params = new URLSearchParams({ career });

  if (search.trim()) {
    params.set("search", search.trim());
  }

  return apiRequest(`/resources?${params.toString()}`);
};