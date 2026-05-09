
import {
  Box, Typography, Grid,
  Stack, Avatar, Container, Rating,
} from "@mui/material";
import StarIcon from "@mui/icons-material/Star";
import { testimonials } from "../data/data";

export default function Testimonials() {
  return (
    <Box sx={{ bgcolor: "background.paper", py: { xs: 10, md: 14 } }}>
      <Container maxWidth="lg">

        <Typography
          variant="h2"
          sx={{ fontSize: { xs: "2.5rem", md: "4rem" }, color: "text.primary", mb: 8 }}
        >
          Kind words
        </Typography>

        <Grid container spacing={4}>
          {testimonials.map((t, i) => (
            <Grid item xs={12} md={4} key={i}>
              <Box
                sx={{
                  p: 4,
                  border: "1px solid",
                  borderColor: "divider",
                  height: "100%",
                }}
              >
                <Rating
                  value={t.rating}
                  readOnly
                  size="small"
                  icon={<StarIcon fontSize="inherit" />}
                  sx={{ mb: 3, color: "text.primary" }}
                />
                <Typography
                  variant="body1"
                  color="text.secondary"
                  sx={{ mb: 4, lineHeight: 1.8, fontStyle: "italic", fontSize: "0.95rem" }}
                >
                  "{t.text}"
                </Typography>
                <Stack direction="row" spacing={2} alignItems="center">
                  <Avatar
                    sx={{
                      bgcolor: "text.primary",
                      color: "background.paper",
                      width: 36,
                      height: 36,
                      fontSize: "0.8rem",
                    }}
                  >
                    {t.initials}
                  </Avatar>
                  <Box>
                    <Typography variant="body2" fontWeight={500} color="text.primary">
                      {t.name}
                    </Typography>
                    <Typography variant="body2" color="text.secondary" sx={{ fontSize: "0.78rem" }}>
                      {t.role}
                    </Typography>
                  </Box>
                </Stack>
              </Box>
            </Grid>
          ))}
        </Grid>

      </Container>
    </Box>
  );
}