
// import AppBar from "@mui/material/AppBar";
// import Toolbar from "@mui/material/Toolbar";
// import Typography from "@mui/material/Typography";
// import Box from "@mui/material/Box";
// import Button from "@mui/material/Button";
// import HomeIcon from "@mui/icons-material/Home";
// import FavoriteIcon from "@mui/icons-material/Favorite";

// export default function Navbar() {
//   return (
//     <AppBar
//       position="fixed"
//       sx={{
//         backgroundColor: "#ffffff",
//         boxShadow: "none",
//         borderBottom: "1px solid #e0e0e0",
//       }}
//     >
//       <Toolbar sx={{ justifyContent: "space-between" }}>
//         <Typography variant="h6" fontWeight="bold" sx={{ color: "black" }}>
//           Salma's Website
//         </Typography>

//         <Box sx={{ display: "flex", gap: 1 }}>
//           <Button startIcon={<HomeIcon />} sx={{ color: "black" }}>
//             Home
//           </Button>
//           <Button startIcon={<FavoriteIcon />} sx={{ color: "black" }}>
//             About
//           </Button>
//         </Box>
//       </Toolbar>
//     </AppBar>
//   );
// }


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
          <Button
            variant="outlined"
            size="small"
            sx={{
              borderColor: "text.primary",
              color: "text.primary",
              "&:hover": { bgcolor: "text.primary", color: "background.default" },
            }}
          >
            Let's talk
          </Button>
        </Stack>

      </Toolbar>
    </AppBar>
  );
}