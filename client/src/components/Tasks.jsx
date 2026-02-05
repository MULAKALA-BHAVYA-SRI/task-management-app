import { useEffect, useState } from "react";
import {
  Box,
  Typography,
  TextField,
  MenuItem,
  Button,
  Grid,
  Paper,
  List,
  ListItem,
  ListItemText,
  IconButton,
} from "@mui/material";
import { Edit, Delete, Assignment } from "@mui/icons-material";
import api from "../api";

const Tasks = () => {
  const [tasks, setTasks] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [form, setForm] = useState({
    title: "",
    description: "",
    status: "Not Started",
    employee: "",
    id: null,
  });

  useEffect(() => {
    fetchTasks();
    fetchEmployees();
  }, []);

  const fetchTasks = async () => {
    const res = await api.get("/tasks");
    setTasks(res.data);
  };

  const fetchEmployees = async () => {
    const res = await api.get("/employees");

    setEmployees(res.data);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = { ...form };
    delete payload.id;

    try {
      if (form.id) {
        await api.put(`/tasks/${form.id}`, payload);
      } else {
        await api.post("/tasks", payload);
      }
      setForm({
        title: "",
        description: "",
        status: "Not Started",
        employee: "",
        id: null,
      });
      fetchTasks();
    } catch {
      alert("Failed to save task.");
    }
  };

  const handleEdit = (task) => {
    setForm({
      title: task.title,
      description: task.description,
      status: task.status,
      employee: task.employee._id,
      id: task._id,
    });
  };

  const handleDelete = async (id) => {
    if (confirm("Delete this task?")) {
      await api.delete(`/tasks/${id}`);
      fetchTasks();
    }
  };

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h5" gutterBottom>
        📌 Manage Tasks
      </Typography>

      <Grid container spacing={4}>
        {/* Task Form */}
        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 3, borderRadius: 2 }}>
            <form onSubmit={handleSubmit}>
              <TextField
                label="Title"
                fullWidth
                margin="normal"
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                required
              />
              <TextField
                label="Description"
                fullWidth
                margin="normal"
                multiline
                value={form.description}
                onChange={(e) =>
                  setForm({ ...form, description: e.target.value })
                }
              />
              <TextField
                label="Status"
                select
                fullWidth
                margin="normal"
                value={form.status}
                onChange={(e) => setForm({ ...form, status: e.target.value })}
              >
                <MenuItem value="Not Started">Not Started</MenuItem>
                <MenuItem value="In Progress">In Progress</MenuItem>
                <MenuItem value="Completed">Completed</MenuItem>
              </TextField>
              <TextField
                label="Assign to"
                select
                fullWidth
                margin="normal"
                value={form.employee}
                onChange={(e) => setForm({ ...form, employee: e.target.value })}
              >
                {employees.map((emp) => (
                  <MenuItem key={emp._id} value={emp._id}>
                    {emp.name} ({emp.position || "N/A"})
                  </MenuItem>
                ))}
              </TextField>
              <Button
                type="submit"
                variant="contained"
                fullWidth
                sx={{ mt: 2 }}
              >
                {form.id ? "Update Task" : "Add Task"}
              </Button>
            </form>
          </Paper>
        </Grid>

        {/* Task List */}
        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 3, borderRadius: 2 }}>
            <Typography variant="h6" gutterBottom>
              Task List
            </Typography>
            <List dense disablePadding>
              {tasks.map((task) => (
                <ListItem
                  key={task._id}
                  disableGutters
                  alignItems="flex-start"
                  sx={{
                    borderBottom: "1px solid #eee",
                    pr: 10, // 👈 reserves space for Edit/Delete icons
                    py: 1.5,
                  }}
                  secondaryAction={
                    <Box sx={{ display: "flex", gap: 1 }}>
                      <IconButton edge="end" onClick={() => handleEdit(task)}>
                        <Edit />
                      </IconButton>
                      <IconButton
                        edge="end"
                        onClick={() => handleDelete(task._id)}
                      >
                        <Delete />
                      </IconButton>
                    </Box>
                  }
                >
                  <Assignment sx={{ mt: 0.5, mr: 1, color: "#1976d2" }} />
                  <ListItemText
                    primaryTypographyProps={{ sx: { fontWeight: 500 } }}
                    primary={task.title}
                    secondary={`${task.status} • ${
                      task.employee?.name || "Unassigned"
                    }`}
                  />
                </ListItem>
              ))}
            </List>
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
};

export default Tasks;
