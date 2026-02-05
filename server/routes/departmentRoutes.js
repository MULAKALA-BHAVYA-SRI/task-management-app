import express from "express";
import Department from "../models/Department.js";

const router = express.Router();

// Get all departments
router.get("/", async (req, res) => {
  const departments = await Department.find();
  res.json(departments);
});

// Create new department
router.post("/", async (req, res) => {
  const { name } = req.body;
  if (!name)
    return res.status(400).json({ error: "Department name is required" });

  const dept = new Department({ name });
  await dept.save();
  res.status(201).json(dept);
});

export default router;
