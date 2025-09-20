import { useEffect, useState } from "react";
import api from "../../services/api"; // Axios instance with JWT

export default function UpdateJobPage() {
  const [jobs, setJobs] = useState([]);
  const [selectedJob, setSelectedJob] = useState(null);
  const [formData, setFormData] = useState({
    title: "",
    location: "",
    skillsRequired: "",
    salary: "",
    description: "",
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const res = await api.get("/jobs/recruiters/my-jobs"); // API to get only recruiter jobs
        setJobs(res.data);
      } catch (err) {
        console.error(err);
        alert("Failed to fetch jobs.");
      } finally {
        setLoading(false);
      }
    };
    fetchJobs();
  }, []);

  const handleEditClick = (job) => {
    setSelectedJob(job);
    setFormData({
      title: job.title,
      location: job.location,
      skillsRequired: job.skillsRequired,
      salary: job.salary,
      description: job.description,
    });
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      await api.put(`/jobs/${selectedJob.id}`, formData);
      alert("Job updated successfully!");
      // Update the local state
      setJobs(
        jobs.map((job) =>
          job.id === selectedJob.id ? { ...job, ...formData } : job
        )
      );
      setSelectedJob(null);
    } catch (err) {
      console.error(err);
      alert("Failed to update job.");
    }
  };

  if (loading) {
    return <p className="text-center mt-10">Loading jobs...</p>;
  }

  return (
    <div className="max-w-4xl mx-auto mt-10 p-6">
      <h1 className="text-2xl font-bold text-blue-700 mb-6">
        Update Your Jobs
      </h1>

      {/* Job list */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        {jobs.length === 0 && <p>No jobs posted yet.</p>}
        {jobs.map((job) => (
          <div
            key={job.id}
            className="p-4 bg-white border rounded shadow hover:shadow-lg cursor-pointer"
            onClick={() => handleEditClick(job)}
          >
            <h2 className="font-semibold text-lg">{job.title}</h2>
            <p className="text-gray-600">{job.location}</p>
            <p className="text-sm text-blue-600">{job.skillsRequired}</p>
            <p className="text-gray-500 text-sm">
              Salary: {job.salary ? `₹${job.salary.toLocaleString()}` : "N/A"}
            </p>
          </div>
        ))}
      </div>

      {/* Update form */}
      {selectedJob && (
        <div className="p-6 bg-white border rounded shadow">
          <h2 className="text-xl font-bold mb-4">
            Update Job: {selectedJob.title}
          </h2>
          <form onSubmit={handleUpdate} className="space-y-4">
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
            <div className="flex gap-4">
              <button
                type="submit"
                className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
              >
                Update Job
              </button>
              <button
                type="button"
                onClick={() => setSelectedJob(null)}
                className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
