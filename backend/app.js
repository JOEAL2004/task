import express from "express";
import dotenv from "dotenv";
import { connectDB } from "./config/db.js";
import taskRoutes from "./routes/tasks.js";

dotenv.config();

const app=express();
app.use(express.json());
app.use("/tasks", taskRoutes);
app.get("/hello", (req, res) => {
  res.json(
    {
      message: "Hello from backend"
    });
});
connectDB();
const PORT=process.env.PORT || 3000;
app.listen(PORT,()=>{
  console.log(`Backend is running at port ${PORT}`);
});