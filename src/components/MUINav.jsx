
import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import HomeIcon from "@mui/icons-material/Home";
import FavoriteIcon from "@mui/icons-material/Favorite";

export default function Navbar() {
  return (
    <AppBar
      position="fixed"
      sx={{
        backgroundColor: "#ffffff",
        boxShadow: "none",
        borderBottom: "1px solid #e0e0e0",
      }}
    >
      <Toolbar sx={{ justifyContent: "space-between" }}>
        <Typography variant="h6" fontWeight="bold" sx={{ color: "black" }}>
          Salma's Website
        </Typography>

        <Box sx={{ display: "flex", gap: 1 }}>
          <Button startIcon={<HomeIcon />} sx={{ color: "black" }}>
            Home
          </Button>
          <Button startIcon={<FavoriteIcon />} sx={{ color: "black" }}>
            About
          </Button>
        </Box>
      </Toolbar>
    </AppBar>
  );
}