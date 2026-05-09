
import {
  Box, Typography, Grid,
  Stack, Chip, Container,
} from "@mui/material";
import BrushIcon      from "@mui/icons-material/Brush";
import CodeIcon       from "@mui/icons-material/Code";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import CameraAltIcon  from "@mui/icons-material/CameraAlt";
import { services }   from "../data/data";

const iconMap = {
  BrushIcon:      <BrushIcon fontSize="large" />,
  CodeIcon:       <CodeIcon fontSize="large" />,
  TrendingUpIcon: <TrendingUpIcon fontSize="large" />,
  CameraAltIcon:  <CameraAltIcon fontSize="large" />,
};

export default function Services() {
  return (
    <Box sx={{ bgcolor: "background.paper", py: { xs: 10, md: 14 } }}>
      <Container maxWidth="lg">

        {/* Header */}
        <Stack
          direction={{ xs: "column", md: "row" }}
          justifyContent="space-between"
          alignItems="flex-end"
          mb={8}
        >
          <Typography
            variant="h2"
            sx={{ fontSize: { xs: "2.5rem", md: "4rem" }, color: "text.primary" }}
          >
            What we do
          </Typography>
          <Typography
            variant="body1"
            color="text.secondary"
            sx={{ maxWidth: 320, mt: { xs: 2, md: 0 } }}
          >
            A focused set of services, executed at the highest level.
          </Typography>
        </Stack>

        {/* Grid */}
        <Grid container spacing={0}>
          {services.map((s, i) => (
            <Grid item xs={12} md={6} key={i}>
              <Box
                sx={{
                  p: 5,
                  border: "1px solid",
                  borderColor: "divider",
                  borderLeft:  i % 2 === 1 ? "none" : undefined,
                  borderTop:   i >= 2      ? "none" : undefined,
                  cursor: "pointer",
                  transition: "background 0.2s",
                  "&:hover": { bgcolor: "background.default" },
                }}
              >
                <Stack direction="row" justifyContent="space-between" alignItems="flex-start" mb={3}>
                  <Box sx={{ color: "text.secondary" }}>{iconMap[s.icon]}</Box>
                  <Chip
                    label={s.tag}
                    size="small"
                    variant="outlined"
                    sx={{ borderColor: "divider", color: "text.secondary" }}
                  />
                </Stack>
                <Typography
                  variant="h3"
                  sx={{ fontSize: "1.6rem", mb: 2, color: "text.primary" }}
                >
                  {s.title}
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.8 }}>
                  {s.desc}
                </Typography>
              </Box>
            </Grid>
          ))}
        </Grid>

      </Container>
    </Box>
  );
}