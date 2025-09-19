import { Routes, Route } from "react-router-dom";
import ResumeHome from "./pages/ResumeHome";
import ResumeTemplates from "./pages/Resume/ResumeTemplates";
import ResumeBuilder from "./pages/Resume/ResumeBuilder";
import ResumeDetails from "./pages/Resume/ResumeDetails";
import AllResumes from "./pages/Resume/AllResumes";
import EditResume from "./pages/Resume/EditResume";
import About from "./pages/Resume/About";
import MainLayout from "./Layout/MainLayout";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import ProtectedRoute from "./components/ProtectedRoute";

export default function App() {
  return (
    <Routes>
      {/* Public routes with layout */}
      <Route element={<MainLayout />}>
        <Route path="/" element={<ResumeHome />} />
        <Route path="/about" element={<About />} />
        <Route path="/templates" element={<ResumeTemplates />} />
      </Route>

      {/* Public routes without layout */}
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />

      {/* Protected routes with layout */}
      <Route element={<ProtectedRoute />}>
        <Route element={<MainLayout />}>
          <Route path="/resumebuilder" element={<ResumeBuilder />} />
          <Route path="/edit-resume/:id" element={<EditResume />} />
          <Route path="/all-resumes" element={<AllResumes />} />
        </Route>
      </Route>

      {/* Public dynamic routes */}
      <Route element={<MainLayout />}>
        <Route path="/resume/:id" element={<ResumeDetails />} />
      </Route>
    </Routes>
  );
}
