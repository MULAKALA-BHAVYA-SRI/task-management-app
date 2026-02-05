import { useEffect, useState } from "react";
import {
  Box,
  Typography,
  Grid,
  Paper,
  Card,
  CardContent,
  LinearProgress,
  Select,
  MenuItem,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  InputLabel,
  FormControl,
} from "@mui/material";
import api from "../api";

const Dashboard = () => {
  const role = localStorage.getItem("userRole");
  const userId = localStorage.getItem("userId");

  const [tasks, setTasks] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [selectedDept, setSelectedDept] = useState("");

  useEffect(() => {
    if (role === "employee") {
      fetchEmployeeTasks();
    } else {
      fetchAllData();
    }
  }, []);

  const fetchEmployeeTasks = async () => {
    const res = await api.get("/tasks");
    const filtered = res.data.filter((t) => t.employee?.userId === userId);
    setTasks(filtered);
  };

  const fetchAllData = async () => {
    const taskRes = await api.get("/tasks");
    const empRes = await api.get("/employees");
    setTasks(taskRes.data);
    setEmployees(empRes.data);
  };

  const handleStatusChange = async (taskId, newStatus) => {
    try {
      await api.put(`/tasks/${taskId}`, { status: newStatus });
      setTasks((prev) =>
        prev.map((t) => (t._id === taskId ? { ...t, status: newStatus } : t))
      );
    } catch (err) {
      alert("Failed to update task");
    }
  };

  const getProgress = (status) => {
    if (status === "Completed") return 100;
    if (status === "In Progress") return 50;
    return 0;
  };

  const getUniqueDepartments = () => {
    const names = employees.map((e) => e.department?.name).filter(Boolean);
    return [...new Set(names)];
  };

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h4" gutterBottom>
        📊 Dashboard
      </Typography>

      {role === "employee" ? (
        <Grid container spacing={3}>
          {tasks.map((task) => (
            <Grid item xs={12} md={6} key={task._id}>
              <Card>
                <CardContent>
                  <Typography variant="h6">{task.title}</Typography>
                  <Typography color="text.secondary">
                    {task.description}
                  </Typography>

                  <Box sx={{ mt: 2 }}>
                    <Typography variant="body2">Status:</Typography>
                    <Select
                      fullWidth:false
                      size="small"
                      value={task.status}
                      disabled={task.status === "Completed"}
                      onChange={(e) =>
                        handleStatusChange(task._id, e.target.value)
                      }
                    >
                      <MenuItem value="Not Started">Not Started</MenuItem>
                      <MenuItem value="In Progress">In Progress</MenuItem>
                      <MenuItem value="Completed">Completed</MenuItem>
                    </Select>
                  </Box>

                  <Box sx={{ mt: 2 }}>
                    <LinearProgress
                      variant="determinate"
                      value={getProgress(task.status)}
                    />
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          ))}
          {tasks.length === 0 && (
            <Grid item xs={12}>
              <Paper sx={{ p: 2 }}>
                <Typography>No tasks assigned.</Typography>
              </Paper>
            </Grid>
          )}
        </Grid>
      ) : (
        <>
          {/* Admin Summary Cards */}
          <Grid container spacing={3} mb={3}>
            <Grid item xs={12} md={3}>
              <Card sx={{ bgcolor: "#e3f2fd" }}>
                <CardContent>
                  <Typography variant="h6">Total Employees</Typography>
                  <Typography variant="h4">{employees.length}</Typography>
                </CardContent>
              </Card>
            </Grid>
            <Grid item xs={12} md={3}>
              <Card sx={{ bgcolor: "#fce4ec" }}>
                <CardContent>
                  <Typography variant="h6">Total Tasks</Typography>
                  <Typography variant="h4">{tasks.length}</Typography>
                </CardContent>
              </Card>
            </Grid>
            <Grid item xs={12} md={3}>
              <Card sx={{ bgcolor: "#e8f5e9" }}>
                <CardContent>
                  <Typography variant="h6">Completed Tasks</Typography>
                  <Typography variant="h4">
                    {tasks.filter((t) => t.status === "Completed").length}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
            <Grid item xs={12} md={3}>
              <Card sx={{ bgcolor: "#fff9c4" }}>
                <CardContent>
                  <Typography variant="h6">In Progress</Typography>
                  <Typography variant="h4">
                    {tasks.filter((t) => t.status === "In Progress").length}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
            <Grid item xs={12} md={3}>
              <Card sx={{ bgcolor: "#ffecb3" }}>
                <CardContent>
                  <Typography variant="h6">Pending Tasks</Typography>
                  <Typography variant="h4">
                    {tasks.filter((t) => t.status === "Not Started").length}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          </Grid>

          {/* Employee Overview with Filter */}
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom>
              👥 Employee Overview
            </Typography>

            {/* Filter by Department Dropdown */}
            <FormControl fullWidth sx={{ mb: 2 }}>
              <InputLabel>Filter by Department</InputLabel>
              <Select
                label="Filter by Department"
                value={selectedDept}
                onChange={(e) => setSelectedDept(e.target.value)}
              >
                <MenuItem value="">All Departments</MenuItem>
                {getUniqueDepartments().map((dept) => (
                  <MenuItem key={dept} value={dept}>
                    {dept}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>

            {/* Employee Table */}
            <TableContainer>
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell>
                      <strong>Name</strong>
                    </TableCell>
                    <TableCell>
                      <strong>Department</strong>
                    </TableCell>
                    <TableCell>
                      <strong>Position</strong>
                    </TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {employees
                    .filter((emp) =>
                      selectedDept
                        ? emp.department?.name === selectedDept
                        : true
                    )
                    .map((emp) => (
                      <TableRow key={emp._id}>
                        <TableCell>{emp.name}</TableCell>
                        <TableCell>{emp.department?.name || "N/A"}</TableCell>
                        <TableCell>{emp.position}</TableCell>
                      </TableRow>
                    ))}
                </TableBody>
              </Table>
            </TableContainer>
          </Paper>
        </>
      )}
    </Box>
  );
};

export default Dashboard;
