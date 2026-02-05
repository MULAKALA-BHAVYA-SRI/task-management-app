import express from "express";
import Employee from "../models/Employee.js";
import Department from "../models/Department.js";

const router = express.Router();

// Get all employees
router.get("/", async (req, res) => {
  const employees = await Employee.find().populate("department");
  res.json(employees);
});

// Create new employee
router.post("/", async (req, res) => {
  const { name, email, phone, position, department } = req.body;
  if (!name || !position || !department)
    return res.status(400).json({ error: "Required fields missing" });

  const emp = new Employee({ name, email, phone, position, department });
  await emp.save();
  res.status(201).json(emp);
});

// Update employee
router.put("/:id", async (req, res) => {
  const { name, email, phone, position, department } = req.body;
  const emp = await Employee.findByIdAndUpdate(
    req.params.id,
    { name, email, phone, position, department },
    { new: true }
  );
  res.json(emp);
});

// Delete employee
router.delete("/:id", async (req, res) => {
  await Employee.findByIdAndDelete(req.params.id);
  res.json({ message: "Employee deleted" });
});

export default router;
