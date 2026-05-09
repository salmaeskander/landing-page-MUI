import * as React from "react";
import { ThemeProvider, CssBaseline } from "@mui/material";
import { getTheme }    from "./theme";
import MUINav         from "./components/MUINav";
import Container            from "./components/Container";
import Details       from "./components/Details";
import Work            from "./components/Work";
import Select from "./components/Select";
import CTA             from "./components/CTA";
import Footer          from "./components/Footer";

export default function App() {
  const [mode, setMode] = React.useState("light");
  const theme  = getTheme(mode);
  const toggle = () => setMode((m) => (m === "light" ? "dark" : "light"));

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
     
      <link
        href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,300;1,400&family=DM+Sans:wght@400;500&display=swap"
        rel="stylesheet"
      />

      <MUINav mode={mode} onToggle={toggle} />
      <Container />
      <Details />
      <Work />
      <Select />
      <CTA />
      <Footer />
    </ThemeProvider>
  );
}