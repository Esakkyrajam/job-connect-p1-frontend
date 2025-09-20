import { useState, useEffect } from "react";
import axios from "axios";

export default function JobListPage() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const token = localStorage.getItem("token");
        const response = await axios.get(
          "https://java-app-job.onrender.com/api/jobs",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );
        console.log(response.data);
        setJobs(response.data);
      } catch (err) {
        console.error("Error fetching jobs: ", err);
      } finally {
        setLoading(false);
      }
    };

    fetchJobs();
  }, []);

  const handleApply = async (jobId) => {
    try {
      const token = localStorage.getItem("token");
      const response = await axios.post(
        `https://java-app-job.onrender.com/api/applications/${jobId}/apply`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      alert("✅ Successfully applied for the job!");
    } catch (error) {
      if (error.response?.data?.message) {
        alert("❌ " + error.response.data.message);
      } else {
        alert("❌ Failed to apply. Try again.");
      }
    }
  };
  if (loading) {
    return <p className="text-center mt-10">Loading jobs...</p>;
  }
  return (
    <div className="max-w-4xl mx-auto mt-10 px-4 min-h-screen">
      <h2 className="text-3xl font-bold text-blue-700 mb-6">Job Openings</h2>

      {jobs.length === 0 ? (
        <p className="text-gray-500 text-lg">No jobs available right now.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {jobs.map((job) => (
            <div
              key={job.id}
              className="p-4 bg-white border rounded-lg shadow-md hover:shadow-lg transition cursor-pointer"
            >
              <h3 className="text-xl font-semibold text-gray-800 mb-1">
                {job.title}
              </h3>
              <p className="text-gray-700 font-medium mb-1">
                Company: {job.recruiter?.companyName || "Unknown"}
              </p>
              <p className="text-gray-600 mb-2">
                Location: {job.location || "Not specified"}
              </p>
              <p className="text-sm text-blue-600 mb-2">
                Skills: {job.skillsRequired || "Not specified"}
              </p>
              <p className="text-gray-500 text-sm mb-4">
                Salary:{" "}
                {job.salary
                  ? `₹${job.salary.toLocaleString()}`
                  : "Not specified"}
              </p>
              <button
                onClick={() => handleApply(job.id)}
                className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition"
              >
                Apply
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
