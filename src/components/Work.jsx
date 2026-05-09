
import {
  Box, Typography, Grid,
  Stack, Card, CardContent, Button,
} from "@mui/material";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import { works } from "../data/data";

export default function Work() {
  return (
    <Box
      sx={{
        py: { xs: 10, md: 14 },
        px: { xs: 3, md: 6 },
        maxWidth: "1200px",
        mx: "auto",
      }}
    >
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
          Selected work
        </Typography>
        <Button endIcon={<ArrowForwardIcon />} sx={{ color: "text.secondary" }}>
          View all projects
        </Button>
      </Stack>

      {/* Projects Grid */}
      <Grid container spacing={2}>
        {works.map((w, i) => (
          <Grid item xs={12} sm={6} md={4} key={i}>
            <Card
              sx={{
                cursor: "pointer",
                "&:hover .work-arrow": {
                  opacity: 1,
                  transform: "translateX(0)",
                },
              }}
            >
              {/* Thumbnail */}
              <Box
                sx={{
                  bgcolor: w.color,
                  height: 220,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Typography
                  sx={{
                    fontFamily: "'Cormorant Garamond', serif",
                    fontSize: "1.2rem",
                    color: "#888",
                    fontStyle: "italic",
                  }}
                >
                  {w.title[0]}
                </Typography>
              </Box>

              {/* Info */}
              <CardContent sx={{ px: 0, pt: 2, pb: "8px !important" }}>
                <Stack direction="row" justifyContent="space-between" alignItems="center">
                  <Box>
                    <Typography variant="body1" fontWeight={500} color="text.primary">
                      {w.title}
                    </Typography>
                    <Typography variant="body2" color="text.secondary" sx={{ fontSize: "0.8rem" }}>
                      {w.category}
                    </Typography>
                  </Box>
                  <ArrowForwardIcon
                    className="work-arrow"
                    sx={{
                      color: "text.secondary",
                      opacity: 0,
                      transform: "translateX(-8px)",
                      transition: "all 0.2s",
                      fontSize: "1.1rem",
                    }}
                  />
                </Stack>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}