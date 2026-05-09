import { createTheme } from "@mui/material";

export const getTheme = (mode) =>
  createTheme({
    palette: {
      mode,
      primary: { main: "#1A1A1A" },
      secondary: { main: "#888888" },
      background: {
        default: mode === "light" ? "#FAFAF8" : "#0F0F0F",
        paper:   mode === "light" ? "#FFFFFF" : "#1A1A1A",
      },
    },
    typography: {
      fontFamily: "'Cormorant Garamond', 'Georgia', serif",
      h1: { fontWeight: 300, letterSpacing: "-0.03em" },
      h2: { fontWeight: 300, letterSpacing: "-0.02em" },
      h3: { fontWeight: 400, letterSpacing: "-0.01em" },
      h6: { fontFamily: "'DM Sans', sans-serif", fontWeight: 500 },
      body1: { fontFamily: "'DM Sans', sans-serif", lineHeight: 1.7 },
      body2: { fontFamily: "'DM Sans', sans-serif" },
      button: { fontFamily: "'DM Sans', sans-serif", letterSpacing: "0.04em" },
    },
    components: {
      MuiButton: {
        styleOverrides: {
          root: {
            borderRadius: 0,
            textTransform: "none",
            fontSize: "0.9rem",
            padding: "12px 28px",
          },
        },
      },
      MuiCard: {
        styleOverrides: {
          root: { borderRadius: 0, boxShadow: "none" },
        },
      },
      MuiChip: {
        styleOverrides: {
          root: {
            borderRadius: 2,
            fontFamily: "'DM Sans', sans-serif",
            fontSize: "0.72rem",
            letterSpacing: "0.06em",
          },
        },
      },
    },
  });