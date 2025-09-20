import axios from "axios";

const BASE_URL = "https://java-app-job.onrender.com/api";

// Axios instance
const api = axios.create({
  baseURL: BASE_URL,
});

// ---------------- AUTH ----------------

// Register recruiter
export const registerRecruiter = async (data) => {
  const response = await api.post("/auth/register/recruiter", data);
  return response.data;
};

// Register jobseeker (multipart form-data)
export const registerJobseeker = async (data) => {
  const formData = new FormData();
  formData.append("name", data.name);
  formData.append("email", data.email);
  formData.append("password", data.password);
  formData.append("phoneNumber", data.phoneNumber);
  formData.append("skills", data.skills);
  formData.append("resume", data.resumeFile);

  const response = await api.post("/auth/register/jobseeker", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  return response.data;
};

// Login
export const login = async (credentials) => {
  const response = await api.post("/auth/login", credentials);
  return response.data;
};

// ---------------- JOBS ----------------

// Post a new job (only recruiter with token)
export const postJob = async (jobData, token) => {
  const response = await api.post("/jobs", jobData, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return response.data;
};

// Get jobs (public)
export const getJobs = async () => {
  const response = await api.get("/jobs");
  return response.data;
};

// Attach token to every request
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;
