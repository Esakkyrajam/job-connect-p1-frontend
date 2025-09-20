import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

export default function ProfilePage() {
  const navigate = useNavigate();
  const [profile, setProfile] = useState({});
  const [role, setRole] = useState("");
  const [editMode, setEditMode] = useState(false);
  const [formData, setFormData] = useState({});

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) navigate("/login");

    const storedRole = localStorage.getItem("role");
    setRole(storedRole);

    axios
      .get("https://java-app-job.onrender.com/api/auth/me", {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => {
        setProfile(res.data);
        setFormData(res.data); // initialize form
      })
      .catch((err) => console.error(err));
  }, [navigate]);

  const handleLogout = () => {
    localStorage.clear();
    navigate("/login");
  };

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleFileChange = (e) => {
    setFormData((prev) => ({ ...prev, resume: e.target.files[0] }));
  };

  const handleSave = async () => {
    const token = localStorage.getItem("token");
    const form = new FormData();
    form.append("id", profile.id);
    form.append("name", formData.name);
    form.append("phoneNumber", formData.phoneNumber);

    if (role === "JOBSEEKER") {
      if (formData.skills) form.append("skills", formData.skills);
      if (formData.resume) form.append("resume", formData.resume);
      await axios.put(
        "https://java-app-job.onrender.com/api/jobseekers/jobseeker/update",
        form,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
    } else if (role === "RECRUITER") {
      if (formData.companyName)
        form.append("companyName", formData.companyName);
      await axios.put(
        "https://java-app-job.onrender.com/api/recruiters/recruiter/update",
        form,
        { headers: { Authorization: `Bearer ${token}` } }
      );
    }

    setEditMode(false);
    setProfile(formData); // update UI
    alert("Profile updated successfully!");
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="bg-white p-6 rounded shadow-md w-full max-w-md">
        <h1 className="text-2xl font-bold text-blue-700 mb-4">Profile</h1>

        {!editMode ? (
          <div className="space-y-4">
            <div>
              <h2 className="text-gray-600 text-sm">Name</h2>
              <p className="text-lg">{profile.name || "Not set"}</p>
            </div>
            <div>
              <h2 className="text-gray-600 text-sm">Email</h2>
              <p className="text-lg">{profile.email || "Not set"}</p>
            </div>
            {role === "JOBSEEKER" && (
              <>
                <div>
                  <h2 className="text-gray-600 text-sm">Skills</h2>
                  <p className="text-lg">{profile.skills || "Not set"}</p>
                </div>
                <div>
                  <h2 className="text-gray-600 text-sm">Resume</h2>
                  {profile.resumeUrl ? (
                    <a
                      href={`https://java-app-job.onrender.com/api/files/resume/${profile.resumeUrl
                        .split("\\")
                        .pop()}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-500 underline"
                    >
                      View Resume
                    </a>
                  ) : (
                    <p>Not uploaded</p>
                  )}
                </div>
                <div>
                  <h2 className="text-gray-600 text-sm">Phone</h2>
                  <p className="text-lg">{profile.phoneNumber || "Not set"}</p>
                </div>
              </>
            )}
            {role === "RECRUITER" && (
              <>
                <div>
                  <h2 className="text-gray-600 text-sm">Company Name</h2>
                  <p className="text-lg">{profile.companyName || "Not set"}</p>
                </div>
                <div>
                  <h2 className="text-gray-600 text-sm">Phone</h2>
                  <p className="text-lg">{profile.phoneNumber || "Not set"}</p>
                </div>
              </>
            )}
          </div>
        ) : (
          <div className="space-y-4">
            <input
              type="text"
              name="name"
              value={formData.name || ""}
              onChange={handleChange}
              className="w-full p-2 border rounded"
            />
            {role === "JOBSEEKER" && (
              <>
                <input
                  type="text"
                  name="skills"
                  value={formData.skills || ""}
                  onChange={handleChange}
                  className="w-full p-2 border rounded"
                  placeholder="Skills"
                />
                <input type="file" name="resume" onChange={handleFileChange} />
                <input
                  type="text"
                  name="phoneNumber"
                  value={formData.phoneNumber || ""}
                  onChange={handleChange}
                  className="w-full p-2 border rounded"
                  placeholder="Phone Number"
                />
              </>
            )}
            {role === "RECRUITER" && (
              <>
                <input
                  type="text"
                  name="companyName"
                  value={formData.companyName || ""}
                  onChange={handleChange}
                  className="w-full p-2 border rounded"
                  placeholder="Company Name"
                />
                <input
                  type="text"
                  name="phoneNumber"
                  value={formData.phoneNumber || ""}
                  onChange={handleChange}
                  className="w-full p-2 border rounded"
                  placeholder="Phone Number"
                />
              </>
            )}
          </div>
        )}

        <div className="mt-6 flex justify-between">
          <button
            onClick={() => setEditMode(!editMode)}
            className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition"
          >
            {editMode ? "Cancel" : "Edit Profile"}
          </button>
          {editMode && (
            <button
              onClick={handleSave}
              className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600 transition"
            >
              Save
            </button>
          )}
          <button
            onClick={handleLogout}
            className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600 transition"
          >
            Logout
          </button>
        </div>
      </div>
    </div>
  );
}
