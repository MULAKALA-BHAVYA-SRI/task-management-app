import { useEffect, useState } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import {
  ThemeProvider,
  createTheme,
  CssBaseline,
  Box,
  Toolbar,
} from "@mui/material";

import themeOptions from "./theme";
import NavBar from "./components/NavBar";
import Sidebar from "./components/Sidebar";

import Login from "./components/Login";
import Register from "./components/Register";
import Dashboard from "./components/Dashboard";
import Employees from "./components/Employees";
import Tasks from "./components/Tasks";
import Reports from "./components/Reports";
import Logout from "./components/Logout";
import NotFound from "./components/NotFound";

const theme = createTheme(themeOptions);

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    const loginStatus = localStorage.getItem("isLoggedIn") === "true";
    setIsLoggedIn(loginStatus);
  }, []);

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Router>
        <NavBar /> {/* ✅ Always show NavBar */}
        <Box sx={{ display: "flex", mt: "64px" }}>
          {" "}
          {/* 👆 offset for fixed NavBar */}
          {isLoggedIn && <Sidebar />}
          <Box
            component="main"
            sx={{
              flexGrow: 1,
              p: 3,
              width: "100%",
              minHeight: "calc(100vh - 64px)",
            }}
          >
            <Routes>
              <Route
                path="/"
                element={isLoggedIn ? <Dashboard /> : <Navigate to="/login" />}
              />
              <Route
                path="/login"
                element={<Login setIsLoggedIn={setIsLoggedIn} />}
              />
              <Route path="/register" element={<Register />} />
              <Route
                path="/employees"
                element={isLoggedIn ? <Employees /> : <Navigate to="/login" />}
              />
              <Route
                path="/tasks"
                element={isLoggedIn ? <Tasks /> : <Navigate to="/login" />}
              />
              <Route
                path="/reports"
                element={isLoggedIn ? <Reports /> : <Navigate to="/login" />}
              />
              <Route
                path="/logout"
                element={<Logout setIsLoggedIn={setIsLoggedIn} />}
              />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Box>
        </Box>
      </Router>
    </ThemeProvider>
  );
}

export default App;
