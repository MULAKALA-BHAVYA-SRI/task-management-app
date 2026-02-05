import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Typography, Box } from "@mui/material";

const Logout = ({ setIsLoggedIn }) => {
  const navigate = useNavigate();

  useEffect(() => {
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("userRole");
    localStorage.removeItem("userId");
    localStorage.removeItem("username");
    setIsLoggedIn(false);
    setTimeout(() => navigate("/login"), 1000);
  }, [navigate, setIsLoggedIn]);

  return (
    <Box sx={{ mt: 10, textAlign: "center" }}>
      <Typography variant="h6">You have been logged out.</Typography>
    </Box>
  );
};

export default Logout;
