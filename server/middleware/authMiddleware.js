import Task from "../models/Task.js";

export const requireRole = (role) => {
  return (req, res, next) => {
    const userRole = req.headers["x-user-role"];
    if (userRole !== role) {
      return res.status(403).json({ error: "Access denied" });
    }
    next();
  };
};

export const requireSelfOrAdmin = async (req, res, next) => {
  const userRole = req.headers["x-user-role"];
  const userId = req.headers["x-user-id"];

  const task = await Task.findById(req.params.id);
  if (!task) return res.status(404).json({ error: "Task not found" });

  if (userRole === "admin" || task.employee.toString() === userId) {
    return next();
  }

  return res
    .status(403)
    .json({ error: "You are not allowed to update this task" });
};
