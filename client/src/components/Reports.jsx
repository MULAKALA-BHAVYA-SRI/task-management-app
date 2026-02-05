import { useEffect, useState } from "react";
import { Grid, Paper, Typography, Box } from "@mui/material";
import api from "../api";

const Reports = () => {
  const [summary, setSummary] = useState({
    employeeCount: 0,
    totalTasks: 0,
    pending: 0,
    inProgress: 0,
    completed: 0,
  });

  useEffect(() => {
    fetchReportData();
  }, []);

  const fetchReportData = async () => {
    const empRes = await api.get("/employees");
    const taskRes = await api.get("/tasks");

    const taskStats = {
      pending: 0,
      inProgress: 0,
      completed: 0,
    };

    taskRes.data.forEach((task) => {
      if (task.status === "Pending") taskStats.pending++;
      if (task.status === "In Progress") taskStats.inProgress++;
      if (task.status === "Completed") taskStats.completed++;
    });

    setSummary({
      employeeCount: empRes.data.length,
      totalTasks: taskRes.data.length,
      ...taskStats,
    });
  };

  const cardStyle = {
    p: 3,
    textAlign: "center",
    borderRadius: 2,
    backgroundColor: "#f5f5fc",
    boxShadow: 2,
  };

  return (
    <Box>
      <Typography variant="h5" gutterBottom>
        📊 Task Management Report
      </Typography>
      <Grid container spacing={3}>
        <Grid item xs={12} md={3}>
          <Paper sx={cardStyle}>
            <Typography variant="h6">Employees</Typography>
            <Typography variant="h4" color="primary">
              {summary.employeeCount}
            </Typography>
          </Paper>
        </Grid>
        <Grid item xs={12} md={3}>
          <Paper sx={cardStyle}>
            <Typography variant="h6">Total Tasks</Typography>
            <Typography variant="h4" color="primary">
              {summary.totalTasks}
            </Typography>
          </Paper>
        </Grid>
        <Grid item xs={12} md={2}>
          <Paper sx={cardStyle}>
            <Typography variant="h6">Pending</Typography>
            <Typography variant="h5" color="orange">
              {summary.pending}
            </Typography>
          </Paper>
        </Grid>
        <Grid item xs={12} md={2}>
          <Paper sx={cardStyle}>
            <Typography variant="h6">In Progress</Typography>
            <Typography variant="h5" color="dodgerblue">
              {summary.inProgress}
            </Typography>
          </Paper>
        </Grid>
        <Grid item xs={12} md={2}>
          <Paper sx={cardStyle}>
            <Typography variant="h6">Completed</Typography>
            <Typography variant="h5" color="green">
              {summary.completed}
            </Typography>
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
};

export default Reports;
