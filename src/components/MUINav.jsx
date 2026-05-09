
import {
  AppBar, Toolbar, Typography,
   Button, Stack, IconButton,
} from "@mui/material";
import LightModeIcon from "@mui/icons-material/LightMode";
import DarkModeIcon  from "@mui/icons-material/DarkMode";

export default function Navbar({ mode, onToggle }) {
  const isDark = mode === "dark";

  return (
    <AppBar
      position="fixed"
      elevation={0}
      sx={{
        bgcolor: "background.default",
        borderBottom: "1px solid",
        borderColor: "divider",
      }}
    >
      <Toolbar sx={{ justifyContent: "space-between", px: { xs: 3, md: 6 } }}>

        <Typography
          sx={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: "1.4rem",
            fontWeight: 600,
            color: "text.primary",
            letterSpacing: "-0.01em",
          }}
        >
          Forma Studio
        </Typography>

    
        <Stack
          direction="row"
          spacing={1}
          alignItems="center"
          sx={{ display: { xs: "none", md: "flex" } }}
        >
          {["Work", "Services", "About", "Contact"].map((item) => (
            <Button
              key={item}
              color="inherit"
              sx={{ color: "text.secondary", fontSize: "0.85rem" }}
            >
              {item}
            </Button>
          ))}
        </Stack>

      
        <Stack direction="row" spacing={1} alignItems="center">
          <IconButton onClick={onToggle} size="small" sx={{ color: "text.secondary" }}>
            {isDark ? <LightModeIcon fontSize="small" /> : <DarkModeIcon fontSize="small" />}
          </IconButton>
         
        </Stack>

      </Toolbar>
    </AppBar>
  );
}