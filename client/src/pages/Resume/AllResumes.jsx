import React, { useEffect, useState } from "react";
import axios from "axios";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { FaEye, FaEdit, FaTrash } from "react-icons/fa";
import toast from "react-hot-toast";

export default function AllResumes() {
  const API_URL = import.meta.env.VITE_API_URL;
  const navigate = useNavigate();

  const [resumes, setResumes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchResumes();
  }, [API_URL]);

  const fetchResumes = async () => {
    try {
      const res = await axios.get(`${API_URL}`);
      setResumes(res.data.data || []);
    } catch (error) {
      console.error("Error fetching resumes:", error);
      toast.error("❌ Failed to fetch resumes");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = (id) => {
    toast(
      (t) => (
        <div className="flex flex-col gap-3">
          <p className="text-sm font-medium">Are you sure you want to delete this resume?</p>
          <div className="flex gap-2">
            <Button
              size="sm"
              variant="destructive"
              onClick={async () => {
                try {
                  await axios.delete(`${API_URL}/${id}`);
                  setResumes((prev) => prev.filter((resume) => resume._id !== id));
                  toast.success("✅ Resume deleted");
                } catch (error) {
                  console.error("Error deleting resume:", error);
                  toast.error("❌ Failed to delete resume");
                } finally {
                  toast.dismiss(t.id);
                }
              }}
            >
              Yes
            </Button>
            <Button size="sm" variant="outline" onClick={() => toast.dismiss(t.id)}>
              No
            </Button>
          </div>
        </div>
      ),
      { duration: 4000 }
    );
  };

  if (loading)
    return <p className="text-center text-gray-500 mt-20 text-lg">Loading resumes...</p>;

  if (!resumes.length)
    return (
      <div className="flex justify-center items-center min-h-[60vh] px-4">
        <Card className="p-8 sm:p-12 text-center bg-gradient-to-r from-pink-50 via-pink-100 to-white shadow-xl rounded-2xl max-w-md w-full">
          <CardTitle className="text-2xl sm:text-3xl font-bold text-pink-600 mb-4">
            No Resumes Found
          </CardTitle>
          <p className="text-gray-700 text-sm sm:text-base">
            You haven't added any resumes yet.
          </p>
        </Card>
      </div>
    );

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-bold text-pink-600">All Resumes</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {resumes.map((resume) => (
          <Card key={resume._id} className="p-4 hover:shadow-lg transition">
            <CardHeader>
              <CardTitle>{resume.personalInfo?.fullName || "Unnamed Resume"}</CardTitle>
            </CardHeader>
            <CardContent>
              <p><strong>Email:</strong> {resume.personalInfo?.email || "-"}</p>
              <p><strong>Phone:</strong> {resume.personalInfo?.phone || "-"}</p>

              <div className="flex flex-col sm:flex-row sm:gap-2 gap-2 mt-4 justify-center sm:justify-start">
                {/* View Resume */}
                <Button
                  className="flex-1 sm:flex-none bg-pink-500 hover:bg-pink-600 text-white font-medium px-4 py-2 rounded-lg shadow-md transition transform hover:scale-105 flex items-center justify-center gap-2"
                  onClick={() => navigate(`/resume/${resume._id}`)}
                >
                  <FaEye /> View
                </Button>

                {/* Edit */}
                <Button
                  className="flex-1 sm:flex-none bg-yellow-500 hover:bg-yellow-600 text-white font-medium px-4 py-2 rounded-lg shadow-md transition transform hover:scale-105 flex items-center justify-center gap-2"
                  onClick={() => navigate(`/edit-resume/${resume._id}`)}
                >
                  <FaEdit /> Edit
                </Button>

                {/* Delete */}
                <Button
                  className="flex-1 sm:flex-none bg-red-500 hover:bg-red-600 text-white font-medium px-4 py-2 rounded-lg shadow-md transition transform hover:scale-105 flex items-center justify-center gap-2"
                  onClick={() => handleDelete(resume._id)}
                >
                  <FaTrash /> Delete
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
