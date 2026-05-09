import * as React from "react";
import { Box, Typography, Button } from "@mui/material";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";

export default function CTA() {
  return (
    <Box
      sx={{
        py: { xs: 12, md: 18 },
        px: { xs: 3, md: 6 },
        maxWidth: "1200px",
        mx: "auto",
        textAlign: "center",
      }}
    >
      <Typography
        variant="h1"
        sx={{
          fontSize: { xs: "3rem", md: "6rem", lg: "8rem" },
          lineHeight: 0.95,
          color: "text.primary",
          mb: 6,
        }}
      >
        Ready to
        <br />
        <Box component="span" sx={{ color: "text.secondary", fontStyle: "italic" }}>
          begin?
        </Box>
      </Typography>

      <Typography variant="body1" color="text.secondary" sx={{ mb: 5, fontSize: "1.05rem" }}>
        Let's build something worth remembering.
      </Typography>

      <Button
        variant="contained"
        size="large"
        endIcon={<ArrowForwardIcon />}
        sx={{
          bgcolor: "text.primary",
          color: "background.default",
          px: 5,
          py: 1.8,
          fontSize: "1rem",
          "&:hover": { bgcolor: "text.secondary" },
        }}
      >
        Start a project
      </Button>
    </Box>
  );
}