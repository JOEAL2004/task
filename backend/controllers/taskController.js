import Task from "../models/Task.js";

export async function createTask(req, res) {
  try {
    console.log("Request body:", req.body);

    const task = await Task.create(req.body);

    console.log("Task created:", task);

    res.status(201).json(task);
  } catch (error) {
    console.error("CREATE TASK ERROR:", error);

    res.status(500).json({
      message: error.message,
    });
  }
}