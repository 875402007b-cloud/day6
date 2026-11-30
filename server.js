import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import helmet from "helmet";
import cors from "cors";
import dns from "node:dns";
// Use Google DNS for MongoDB Atlas
dns.setServers(["8.8.8.8", "8.8.4.4"]);

import userRoutes from "./routes/userRoute.js";

import adminRoutes from "./routes/adminRoute.js";

import studentRoutes from "./routes/studentRoute.js";

dotenv.config();

const PORT = process.env.PORT || 5001;
const app = express();
app.use(helmet());
app.use(cors({
    origin: "http://localhost:5173"
}));
app.use(express.json());
app.use("/api/users", userRoutes);
app.use("/api/admins", adminRoutes);
app.use("/api/students", studentRoutes);
mongoose.set("sanitizeFilter", true);

const startServer = async() => {
    try {
        await mongoose.connect(process.env.MONGOOSE_URL);
        console.log("MongoDB atLas Connected");
        app.listen(PORT, () => {
            console.log(`Server running on http://localhost:${PORT}`);
        });
    } catch (error) {
        console.error("MongoDB connection failed:",error);
        process.exit(1);
    }
};
startServer();