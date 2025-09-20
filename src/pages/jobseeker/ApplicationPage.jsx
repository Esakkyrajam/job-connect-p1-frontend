import { useEffect, useState } from "react";
import { getApplications } from "../../services/jobService";

export default function ApplicationPage() {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchApps = async () => {
      try {
        const response = await getApplications();
        setApplications(response.data);
      } catch (err) {
        console.error("❌ Error fetching applications:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchApps();
  }, []);

  if (loading) return <p>Loading...</p>;
  return (
    <div className="p-6 min-h-screen bg-gray-50">
      <h1 className="text-3xl font-bold text-blue-700 mb-6">Applications</h1>

      {applications.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {applications.map((app) => {
            let statusColor = "bg-teal-500"; 
            if (app.status === "Success") statusColor = "bg-green-500";
            else if (app.status === "Rejected") statusColor = "bg-red-500";

            return (
              <div
                key={app.id}
                className="bg-white shadow-md rounded-lg p-4 hover:shadow-lg transition cursor-pointer"
              >
                <h2 className="text-xl font-semibold text-gray-800 mb-2">
                  {app.job.title}
                </h2>
                <p className="text-gray-600 mb-2">
                  <span className="font-semibold">Company:</span>{" "}
                  {app.job.recruiter.companyName}
                </p>
                <p className="text-gray-600 mb-2">
                  <span className="font-semibold">Location:</span>{" "}
                  {app.job.location}
                </p>
                <p className="text-gray-600 mb-2">
                  <span className="font-semibold">Skills:</span>{" "}
                  {app.job.skillsRequired}
                </p>
                <span
                  className={`${statusColor} text-white text-sm font-semibold px-3 py-1 rounded-full`}
                >
                  {app.status}
                </span>
              </div>
            );
          })}
        </div>
      ) : (
        <p className="text-gray-500 text-lg">No applications found.</p>
      )}
    </div>
  );
}
