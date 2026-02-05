import { useEffect, useState } from "react";
import {
  Box,
  Button,
  TextField,
  Typography,
  Grid,
  MenuItem,
  IconButton,
  List,
  ListItem,
  ListItemText,
  Divider,
  Paper,
} from "@mui/material";
import { Edit, Delete, People, Person } from "@mui/icons-material";
import api from "../api";

const Employees = () => {
  const [employees, setEmployees] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    position: "",
    department: "",
    id: null,
  });

  useEffect(() => {
    fetchEmployees();
    fetchDepartments();
  }, []);

  const fetchEmployees = async () => {
    const res = await api.get("/employees");
    setEmployees(res.data);
  };

  const fetchDepartments = async () => {
    const res = await api.get("/departments");
    setDepartments(res.data);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = { ...form };
    delete payload.id;

    try {
      if (form.id) {
        await api.put(`/employees/${form.id}`, payload);
      } else {
        await api.post("/employees", payload);
      }
      setForm({
        name: "",
        email: "",
        phone: "",
        position: "",
        department: "",
        id: null,
      });
      fetchEmployees();
    } catch {
      alert("Failed to save employee.");
    }
  };

  const handleEdit = (emp) => {
    setForm({
      name: emp.name,
      email: emp.email,
      phone: emp.phone,
      position: emp.position,
      department: emp.department._id,
      id: emp._id,
    });
  };

  const handleDelete = async (id) => {
    if (confirm("Delete this employee?")) {
      await api.delete(`/employees/${id}`);
      fetchEmployees();
    }
  };

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h5" gutterBottom>
        👥 Manage Employees
      </Typography>

      <Grid container spacing={4}>
        {/* Form Section */}
        <Grid item xs={12} md={6} lg={5}>
          <Paper sx={{ p: 3, borderRadius: 2 }}>
            <form onSubmit={handleSubmit}>
              <TextField
                label="Name"
                fullWidth
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                margin="normal"
                required
              />
              <TextField
                label="Email"
                fullWidth
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                margin="normal"
              />
              <TextField
                label="Phone"
                fullWidth
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                margin="normal"
              />
              <TextField
                label="Position"
                fullWidth
                value={form.position}
                onChange={(e) => setForm({ ...form, position: e.target.value })}
                margin="normal"
                required
              />
              <TextField
                label="Department"
                select
                fullWidth
                value={form.department}
                onChange={(e) =>
                  setForm({ ...form, department: e.target.value })
                }
                margin="normal"
                required
              >
                {departments.map((d) => (
                  <MenuItem key={d._id} value={d._id}>
                    {d.name}
                  </MenuItem>
                ))}
              </TextField>
              <Button
                variant="contained"
                type="submit"
                fullWidth
                sx={{ mt: 2 }}
              >
                {form.id ? "Update" : "Add"}
              </Button>
            </form>
          </Paper>
        </Grid>

        {/* Employee List Section */}
        <Grid item xs={12} md={6} lg={7}>
          <Paper sx={{ p: 3, borderRadius: 2 }}>
            <Typography variant="h6" gutterBottom>
              Employee List
            </Typography>
            <List dense disablePadding>
              {employees.map((emp) => (
                <ListItem
                  key={emp._id}
                  disableGutters
                  sx={{
                    borderBottom: "1px solid #eee",
                    pr: 8,
                    alignItems: "flex-start",
                  }}
                  secondaryAction={
                    <Box sx={{ display: "flex", gap: 1 }}>
                      <IconButton onClick={() => handleEdit(emp)} edge="end">
                        <Edit />
                      </IconButton>
                      <IconButton
                        onClick={() => handleDelete(emp._id)}
                        edge="end"
                      >
                        <Delete />
                      </IconButton>
                    </Box>
                  }
                >
                  <Person sx={{ mr: 1, color: "#1976d2" }} />

                  <ListItemText
                    primary={`${emp.name} (${emp.position})`}
                    secondary={emp.department?.name}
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

export default Employees;
