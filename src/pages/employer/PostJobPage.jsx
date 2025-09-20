import { useState } from "react";
import { postJob } from "../../services/api";

export default function PostJobPage() {
  const [formData, setFormData] = useState({
    title: "",
    location: "",
    skillsRequired: "",
    salary: "",
    description: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem("token");
      const companyName = localStorage.getItem("companyName"); 

      const jobPayload = {
        ...formData,
        companyName, 
      };

      const data = await postJob(jobPayload, token);
      alert("Job posted successfully!");
      console.log(data);

      setFormData({
        title: "",
        location: "",
        skillsRequired: "",
        salary: "",
        description: "",
      });
    } catch (error) {
      console.error(error);
      alert("Failed to post job.");
    }
  };

  return (
    <div className="max-w-2xl mx-auto mt-10 p-6 bg-white shadow rounded">
      <h2 className="text-2xl font-bold mb-6">Post a New Job</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          name="title"
          value={formData.title}
          onChange={handleChange}
          placeholder="Job Title"
          className="w-full border p-2 rounded"
        />
        <input
          name="location"
          value={formData.location}
          onChange={handleChange}
          placeholder="Location"
          className="w-full border p-2 rounded"
        />
        <input
          name="skillsRequired"
          value={formData.skillsRequired}
          onChange={handleChange}
          placeholder="Skills Required (comma separated)"
          className="w-full border p-2 rounded"
        />
        <input
          name="salary"
          type="number"
          value={formData.salary}
          onChange={handleChange}
          placeholder="Salary"
          className="w-full border p-2 rounded"
        />
        <textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
          placeholder="Job Description"
          className="w-full border p-2 rounded"
        />
        <button
          type="submit"
          className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
        >
          Post Job
        </button>
      </form>
    </div>
  );
}
