import express from "express";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import resumeRoutes from "./router/ReumeRoutes.js"; // ✅ fixed path & typo
import UserRoute from "./router/UserRoute.js";

import cors from "cors";

dotenv.config();

const app = express();

// Middleware
app.use(express.json());

// ✅ Enable CORS only for React frontend
app.use(cors({
  origin: "http://localhost:5173",
  methods: ["GET", "POST", "PUT", "DELETE"], // allowed HTTP methods
  credentials: true // if you need to send cookies/auth headers
}));

// Routes
app.use("/api/auth", UserRoute);
app.use("/api/resumes", resumeRoutes);

// Start Server after DB connection
const PORT = process.env.PORT || 5000;

connectDB().then(() => {
  app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
});
