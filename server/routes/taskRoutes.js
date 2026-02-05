import express from "express";
import Task from "../models/Task.js";
import Employee from "../models/Employee.js";

const router = express.Router();

// ✅ GET tasks (optionally filter by employee.userId)
router.get("/", async (req, res) => {
  const { employeeId } = req.query;

  let filter = {};
  if (employeeId) {
    const emp = await Employee.findOne({ userId: employeeId });
    if (emp) {
      filter.employee = emp._id;
    }
  }

  try {
    const tasks = await Task.find(filter).populate({
      path: "employee",
      select: "name position email userId",
    });

    res.json(tasks);
  } catch (err) {
    console.error("❌ Error fetching tasks:", err.message);
    res.status(500).json({ error: "Failed to fetch tasks" });
  }
});

// ✅ POST: Create a new task
router.post("/", async (req, res) => {
  const { title, description, status, employee } = req.body;

  try {
    const task = new Task({ title, description, status, employee });
    await task.save();
    res.status(201).json(task);
  } catch (err) {
    console.error("❌ Error creating task:", err.message);
    res.status(500).json({ error: "Failed to create task" });
  }
});

// ✅ PUT: Update task (with lock for completed)
router.put("/:id", async (req, res) => {
  const { title, description, status, employee } = req.body;

  try {
    const existing = await Task.findById(req.params.id);
    if (!existing) return res.status(404).json({ error: "Task not found" });

    if (existing.status === "Completed") {
      return res.status(400).json({ error: "Cannot update a completed task" });
    }

    const updated = await Task.findByIdAndUpdate(
      req.params.id,
      { title, description, status, employee },
      { new: true }
    );

    res.json(updated);
  } catch (err) {
    console.error("❌ Error updating task:", err.message);
    res.status(500).json({ error: "Failed to update task" });
  }
});

// ✅ DELETE: Remove task
router.delete("/:id", async (req, res) => {
  try {
    await Task.findByIdAndDelete(req.params.id);
    res.json({ message: "Task deleted" });
  } catch (err) {
    console.error("❌ Error deleting task:", err.message);
    res.status(500).json({ error: "Failed to delete task" });
  }
});

export default router;
