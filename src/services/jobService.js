import axios from "axios";

const API_URL = "https://java-app-job.onrender.com/api";

export const getJobs = () => {
  const token = localStorage.getItem("token");
  return axios.get(`${API_URL}/jobs`, {
    headers: { Authorization: `Bearer ${token}` },
  });
};

export const applyToJob = (jobId, token) => {
  return axios.post(
    `${API_URL}/applications/${jobId}/apply`,
    {},
    { headers: { Authorization: `Bearer ${token}` } }
  );
};

export const getApplications = () => {
  const token = localStorage.getItem("token");
  return axios.get(`${API_URL}/applications/my-applications`, {
    headers: { Authorization: `Bearer ${token}` },
  });
};
