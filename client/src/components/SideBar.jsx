import {
  Drawer,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Toolbar,
  Divider,
  Box,
} from "@mui/material";
import {
  Dashboard,
  Group,
  Assignment,
  BarChart,
  Logout,
} from "@mui/icons-material";
import { Link, useNavigate } from "react-router-dom";

const drawerWidth = 240;

const Sidebar = () => {
  const navigate = useNavigate();
  const role = localStorage.getItem("userRole");

  const handleLogout = () => {
    localStorage.clear();
    navigate("/login");
  };

  const menuItems = [
    { text: "Dashboard", icon: <Dashboard />, path: "/" },
    ...(role === "admin"
      ? [
          { text: "Employees", icon: <Group />, path: "/employees" },
          { text: "Tasks", icon: <Assignment />, path: "/tasks" },
          //   { text: "Reports", icon: <BarChart />, path: "/reports" },
        ]
      : []),
    {
      text: "Logout",
      icon: <Logout />,
      path: "/logout",
      onClick: handleLogout,
    },
  ];

  return (
    <Drawer
      variant="permanent"
      sx={{
        width: drawerWidth,
        flexShrink: 0,
        [`& .MuiDrawer-paper`]: {
          width: drawerWidth,
          boxSizing: "border-box",
          backgroundColor: "#f7f9fb",
          borderRight: "1px solid #e0e0e0",
        },
      }}
    >
      <Toolbar />
      <Box sx={{ overflow: "auto" }}>
        <List>
          {menuItems.map(({ text, icon, path, onClick }) => (
            <ListItem
              button
              key={text}
              component={Link}
              to={path}
              onClick={onClick}
              sx={{
                "&:hover": {
                  backgroundColor: "#e3f2fd",
                },
              }}
            >
              <ListItemIcon sx={{ color: "#3f51b5" }}>{icon}</ListItemIcon>
              <ListItemText primary={text} />
            </ListItem>
          ))}
        </List>
        <Divider />
      </Box>
    </Drawer>
  );
};

export default Sidebar;
