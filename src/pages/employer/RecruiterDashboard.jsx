import { useState, useEffect } from "react";
import api from "../../services/api"; // axios instance with JWT interceptor

export default function RecruiterDashboard() {
  const [applications, setApplications] = useState([]);
  const [selectedApp, setSelectedApp] = useState(null);
  const [loading, setLoading] = useState(true);

  function getFileName(filePath) {
    if (!filePath) return "";
    return filePath.split("\\").pop().split("/").pop();
  }

  // Fetch applications on component mount
  useEffect(() => {
    const fetchApplications = async () => {
      try {
        const res = await api.get("/recruiters/applications");
        setApplications(res.data);
      } catch (err) {
        alert("Failed to fetch applications. Check console.");
      } finally {
        setLoading(false);
      }
    };
    fetchApplications();
  }, []);

  const approveInterview = async (id) => {
    try {
      await api.post(`/applications/${id}/approve`);
      alert("Candidate approved for interview!");
      setApplications(
        applications.map((app) =>
          app.id === id ? { ...app, status: "APPROVED" } : app
        )
      );
      setSelectedApp((prev) =>
        prev && prev.id === id ? { ...prev, status: "APPROVED" } : prev
      );
    } catch (err) {
      alert("Failed to approve candidate.");
    }
  };

  const rejectInterview = async (id) => {
    try {
      await api.post(`/applications/${id}/reject`);
      alert("Candidate rejected.");
      setApplications(
        applications.map((app) =>
          app.id === id ? { ...app, status: "REJECTED" } : app
        )
      );
      setSelectedApp((prev) =>
        prev && prev.id === id ? { ...prev, status: "REJECTED" } : prev
      );
    } catch (err) {
      alert("Failed to reject candidate.");
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <p className="text-lg text-gray-600">Loading applications...</p>
      </div>
    );
  }

  const companyName =
    applications.length > 0 ? applications[0].job.recruiter.companyName : "";

  return (
    <div className="container mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4">
        Recruiter Dashboard {companyName && `- ${companyName}`}
      </h1>

      {applications.length === 0 ? (
        <p>No applications yet.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {applications.map((app) => (
            <div
              key={app.id}
              className="p-4 bg-white rounded shadow cursor-pointer hover:shadow-lg"
              onClick={() => setSelectedApp(app)}
            >
              <h2 className="font-semibold text-lg">{app.jobseeker.name}</h2>
              <p className="text-sm text-gray-600">{app.jobseeker.skills}</p>
              <p
                className={`text-xs mt-2 ${
                  app.status === "APPROVED" ? "text-green-600" : "text-gray-500"
                }`}
              >
                Status: {app.status}
              </p>
            </div>
          ))}
        </div>
      )}

      {/* Candidate details modal */}
      {/* {selectedApp && (
        <div className="mt-6 p-6 bg-white rounded shadow">
          <h2 className="text-xl font-bold mb-2">Candidate Details</h2>
          <p>
            <strong>Name:</strong> {selectedApp.jobseeker.name}
          </p>
          <p>
            <strong>Email:</strong> {selectedApp.jobseeker.email}
          </p>
          <p>
            <strong>Phone:</strong> {selectedApp.jobseeker.phoneNumber}
          </p>
          <p>
            <strong>Skills:</strong> {selectedApp.jobseeker.skills}
          </p>
         
          <a
            href={`http://localhost:8080/api/files/resume/${getFileName(
              selectedApp.jobseeker.resumeUrl
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-600 hover:underline block mt-2"
          >
            View Resume
          </a>

          {selectedApp.status !== "APPROVED" && (
            <button
              onClick={() => approveInterview(selectedApp.id)}
              className="mt-4 px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
            >
              Approve for Interview
            </button>
          )}

          <button
            onClick={() => setSelectedApp(null)}
            className="mt-4 px-4 py-2 bg-gray-300 rounded hover:bg-gray-400 ml-2"
          >
            Close
          </button>
        </div>
      )} */}
      {selectedApp && (
        <div className="mt-6 p-6 bg-white rounded shadow">
          <h2 className="text-xl font-bold mb-2">Candidate Details</h2>
          <p>
            <strong>Name:</strong> {selectedApp.jobseeker.name}
          </p>
          <p>
            <strong>Email:</strong> {selectedApp.jobseeker.email}
          </p>
          <p>
            <strong>Phone:</strong> {selectedApp.jobseeker.phoneNumber}
          </p>
          <p>
            <strong>Skills:</strong> {selectedApp.jobseeker.skills}
          </p>

          <a
            href={`https://java-app-job.onrender.com/api/files/resume/${getFileName(
              selectedApp.jobseeker.resumeUrl
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-600 hover:underline block mt-2"
          >
            View Resume
          </a>

          <div className="mt-4 flex gap-4">
            {selectedApp.status !== "APPROVED" &&
              selectedApp.status !== "REJECTED" && (
                <>
                  <button
                    onClick={() => approveInterview(selectedApp.id)}
                    className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
                  >
                    Approve
                  </button>
                  <button
                    onClick={() => rejectInterview(selectedApp.id)}
                    className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700"
                  >
                    Reject
                  </button>
                </>
              )}
            <button
              onClick={() => setSelectedApp(null)}
              className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
