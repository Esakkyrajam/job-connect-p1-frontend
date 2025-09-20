import { useState } from "react";
import api from "../../services/api";
import { useNavigate } from "react-router-dom";

export default function JobseekerRegister() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    phoneNumber: "",
    skills: "",
    resume: null,
  });

  const navigate = useNavigate();
  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (name === "resume") {
      setFormData({ ...formData, resume: files[0] });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const data = new FormData();
    data.append("name", formData.name);
    data.append("email", formData.email);
    data.append("password", formData.password);
    data.append("phoneNumber", formData.phoneNumber);
    data.append("skills", formData.skills);
    data.append("resume", formData.resume);

    try {
      const res = await api.post("/auth/register/jobseeker", data);
      alert("Registration successful! Please login.");
      console.log(res.data);
      navigate("/login");
    } catch (error) {
      console.error("Registration failed:", error);
      alert("Registration failed");
    }
  };

  return (
    <div className="max-w-md mx-auto mt-10 p-6 bg-white shadow rounded">
      <h1 className="text-xl font-bold mb-4">Jobseeker Registration</h1>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          name="name"
          type="text"
          placeholder="Name"
          required
          onChange={handleChange}
          className="w-full p-2 border rounded"
        />

        <input
          name="email"
          type="email"
          placeholder="Email"
          required
          onChange={handleChange}
          className="w-full p-2 border rounded"
        />

        <input
          name="password"
          type="password"
          placeholder="Password"
          required
          onChange={handleChange}
          className="w-full p-2 border rounded"
        />

        <input
          name="phoneNumber"
          type="text"
          placeholder="Phone Number"
          required
          onChange={handleChange}
          className="w-full p-2 border rounded"
        />

        <input
          name="skills"
          type="text"
          placeholder="Skills (optional)"
          onChange={handleChange}
          className="w-full p-2 border rounded"
        />

        <input
          name="resume"
          type="file"
          required
          onChange={handleChange}
          className="w-full p-2 border rounded"
        />

        <button
          type="submit"
          className="w-full bg-blue-600 text-white p-2 rounded hover:bg-blue-700"
        >
          Register
        </button>
      </form>
    </div>
  );
}
