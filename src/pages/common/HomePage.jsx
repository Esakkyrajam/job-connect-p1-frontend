import { Link } from "react-router-dom";

export default function HomePage() {
  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role");

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center px-4">
      <h1 className="text-4xl font-bold text-blue-700 mb-6 text-center">
        JobConnect Portal
      </h1>
      <p className="text-lg text-gray-600 mb-8 text-center max-w-md">
        Find your dream job or hire the best talent. Explore opportunities
        today!
      </p>

      {!token ? (
        <div className="flex flex-col sm:flex-row gap-4">
          <Link
            to="/jobs"
            className="px-6 py-3 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
          >
            Browse Jobs
          </Link>
          <Link
            to="/login"
            className="px-6 py-3 bg-blue-500 text-white rounded hover:bg-green-600 transition"
          >
            Login
          </Link>
          <Link
            to="/register/jobseeker"
            className="px-6 py-3 bg-blue-500 text-white rounded hover:bg-purple-600 transition"
          >
            Register as Jobseeker
          </Link>
          <Link
            to="/register/recruiter"
            className="px-6 py-3 bg-blue-500 text-white rounded hover:bg-orange-600 transition"
          >
            Register as Recruiter
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 w-full max-w-4xl">
          {role === "JOBSEEKER" && (
            <>
              <Link
                to="/profile"
                className="p-6 bg-blue-500 text-white rounded shadow hover:shadow-lg transition text-center"
              >
                Profile
              </Link>
              <Link
                to="/jobs"
                className="p-6 bg-blue-500 text-white rounded shadow hover:shadow-lg transition text-center"
              >
                Browse Jobs
              </Link>
              <Link
                to="/jobseeker/applications"
                className="p-6 bg-blue-500 text-white rounded shadow hover:shadow-lg transition text-center"
              >
                My Applications
              </Link>
            </>
          )}

          {role === "RECRUITER" && (
            <>
              <Link
                to="/profile"
                className="p-6 bg-blue-500 text-white rounded shadow hover:shadow-lg transition text-center"
              >
                Profile
              </Link>
              <Link
                to="/recruiter-dashboard"
                className="p-6 bg-blue-500 text-white rounded shadow hover:shadow-lg transition text-center"
              >
                Recruiter Dashboard
              </Link>
              {/* Changed this to link to the update job page */}
              <Link
                to="/employer/update-job"
                className="p-6 bg-blue-500 text-white rounded shadow hover:shadow-lg transition text-center"
              >
                Update Job
              </Link>
            </>
          )}
        </div>
      )}
    </div>
  );
}
