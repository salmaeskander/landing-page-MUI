import { Box, Typography, Button, Container, Stack } from "@mui/material";

export default function HeroSection() {
  return (
    <Box
      sx={{
        minHeight: "100vh",
        backgroundImage:
          "url('https://images.unsplash.com/photo-1498050108023-c5249f4df085')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        display: "flex",
        alignItems: "center",
        pt: "64px",
      }}
    >
      <Container maxWidth="lg">
        <Stack spacing={3}>
          <Typography
            variant="h2"
            fontWeight="bold"
            color="white"
            sx={{ fontSize: { xs: "2.5rem", md: "5rem" } }}
          >
            my website
            <br />
            material ui
          </Typography>

          <Stack direction="row" spacing={2}>
            <Button variant="contained" size="large">
              Get Started
            </Button>
            <Button
              variant="outlined"
              size="large"
              sx={{ color: "white", borderColor: "white" }}
            >
              Learn More
            </Button>
          </Stack>
        </Stack>
      </Container>
    </Box>
  );
}