import { Box, Typography } from "@mui/material";

const NotFound = () => {
  return (
    <Box sx={{ p: 4, textAlign: "center" }}>
      <Typography variant="h4">404 - Page Not Found</Typography>
      <Typography variant="body1" color="text.secondary">
        The page you're looking for doesn't exist.
      </Typography>
    </Box>
  );
};

export default NotFound;
