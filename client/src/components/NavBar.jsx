import { AppBar, Toolbar, Typography, Box } from "@mui/material";

const NavBar = () => {
  const username = localStorage.getItem("username");

  return (
    <AppBar
      position="fixed"
      color="primary"
      sx={{ zIndex: (theme) => theme.zIndex.drawer + 1 }}
    >
      <Toolbar>
        <Typography variant="h6" sx={{ flexGrow: 1 }}>
          Task Manager
        </Typography>
        {username && (
          <Box>
            <Typography variant="subtitle2">Hello, {username}</Typography>
          </Box>
        )}
      </Toolbar>
    </AppBar>
  );
};

export default NavBar;
