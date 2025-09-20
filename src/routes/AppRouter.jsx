import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
import ProtectedRoute from "./ProtectedRoute";

// Pages
import HomePage from "../pages/common/HomePage";
import LoginPage from "../pages/common/LoginPage";
import ProfilePage from "../pages/common/ProfilePage";
import ApplicationPage from "../pages/jobseeker/ApplicationPage";
import RecruiterDashboard from "../pages/employer/RecruiterDashboard";
import NotFoundPage from "../pages/NotFoundPage";
import JobListPage from "../pages/jobs/JobListPage";
import PostJobPage from "../pages/employer/PostJobPage";
import RegisterRecruiter from "../pages/common/RegisterRecruiter";
import RegisterJobseeker from "../pages/common/RegisterJobseeker";
import UpdateJobPage from "../pages/employer/UpdateJobPage";

export default function AppRouter() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<HomePage />} />
          <Route path="login" element={<LoginPage />} />
          <Route path="profile" element={<ProfilePage />} />
          <Route
            path="jobseeker/applications"
            element={
              <ProtectedRoute role="JOBSEEKER">
                <ApplicationPage />
              </ProtectedRoute>
            }
          />

          {/* recruiter */}
          <Route
            path="recruiter-dashboard"
            element={
              <ProtectedRoute role="RECRUITER">
                <RecruiterDashboard />
              </ProtectedRoute>
            }
          />
          {/* 404 */}
          <Route path="*" element={<NotFoundPage />} />
          <Route path="jobs" element={<JobListPage />} />
          <Route
            path="employer/post-job"
            element={
              <ProtectedRoute role="RECRUITER">
                <PostJobPage />
              </ProtectedRoute>
            }
          />
        </Route>
        <Route path="register/recruiter" element={<RegisterRecruiter />} />
        <Route path="register/jobseeker" element={<RegisterJobseeker />} />
        {/* <Route path="login" element={<LoginPage />} /> */}
        <Route
          path="employer/update-job"
          element={
            <ProtectedRoute role="RECRUITER">
              <UpdateJobPage />
            </ProtectedRoute>
          }
        />
      </Routes>
    </Router>
  );
}
