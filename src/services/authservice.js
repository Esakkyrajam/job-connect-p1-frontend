import axios from "axios";

const BASE_URL = "https://java-app-job.onrender.com"; 

export const registerJobseeker = async (jobseekerData) => {
  try {
    const formData = new FormData();
    formData.append("name", jobseekerData.name);
    formData.append("email", jobseekerData.email);
    formData.append("password", jobseekerData.password);
    formData.append("phoneNumber", jobseekerData.phoneNumber);
    formData.append("skills", jobseekerData.skills);
    formData.append("resume", jobseekerData.resumeFile); 

    const response = await axios.post(
      `${BASE_URL}/api/auth/register/jobseeker`,
      formData,
      {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      }
    );

    console.log("Jobseeker Registered:", response.data);
    return response.data;
  } catch (error) {
    console.error("Registration Error:", error.response?.data || error.message);
    throw error;
  }
};

export const login = async (credentials) => {
  try {
    const response = await axios.post(
      `${BASE_URL}/api/auth/login`,
      credentials
    );
    return response.data; // token + user info
  } catch (error) {
    throw error.response ? error.response.data : error;
  }
};

export const registerRecruiter = async (recruiterData) => {
  try {
    const response = await axios.post(
      `${BASE_URL}/api/auth/register/recruiter`,
      recruiterData,
      {
        headers: {
          "Content-Type": "application/json",
        },
      }
    );

    console.log("Recruiter Registered:", response.data);
    return response.data;
  } catch (error) {
    console.error(
      "Recruiter Registration Error:",
      error.response?.data || error.message
    );
    throw error;
  }
};
