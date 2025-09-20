import { Link, useNavigate } from "react-router-dom";

export default function Navbar() {
  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role");
  const name = localStorage.getItem("name");
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.clear();
    navigate("/login");
  };

  return (
    <nav className="bg-blue-600 text-white p-4">
      <div className="container mx-auto flex justify-between items-center">
        <Link to="/" className="text-xl font-bold">
          JobConnect
        </Link>

        <div className="space-x-4">
          {!token && (
            <>
              <Link to="/login" className="hover:underline">
                Login
              </Link>
              <Link to="/register/recruiter" className="hover:underline">
                Recruiter
              </Link>
              <Link to="/register/jobseeker" className="hover:underline">
                Jobseeker
              </Link>
            </>
          )}

          {token && (
            <>
              {/* <span className="capitalize">{name}</span> */}

              {role === "JOBSEEKER" && (
                <>
                  <Link to="/jobs" className="hover:underline">
                    Job List
                  </Link>
                  <Link
                    to="/jobseeker/applications"
                    className="hover:underline"
                  >
                    My Applications
                  </Link>
                </>
              )}

              {role === "RECRUITER" && (
                <>
                  <Link to="/recruiter-dashboard" className="hover:underline">
                    Dashboard
                  </Link>
                  <Link to="/employer/post-job" className="hover:underline">
                    Post Job
                  </Link>
                </>
              )}

              <Link to="/profile" className="hover:underline">
                Profile
              </Link>
              <button
                onClick={handleLogout}
                className="ml-2 px-2 py-1 bg-red-500 rounded hover:bg-red-700 transition"
              >
                Logout
              </button>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
