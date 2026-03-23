import React from "react";
import { Box, Container, Grid, Typography, Button, Card, CardContent } from "@mui/material";
import { useNavigate } from "react-router-dom";
import WorkOutlineIcon from "@mui/icons-material/WorkOutline";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";
import SupportAgentIcon from "@mui/icons-material/SupportAgent";

const Welcome = () => {
  const navigate = useNavigate();

  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "#f5f5f5", py: 6 }}>
      <Container maxWidth="lg">
        {/* Hero Section */}
        <Box textAlign="center" sx={{ mb: 6 }}>
          <Typography variant="h3" fontWeight="bold" color="primary" gutterBottom>
            Find the Right Talent for Your Business
          </Typography>
          <Typography variant="h6" color="textSecondary" sx={{ maxWidth: 700, mx: "auto" }}>
            Post jobs, review applications, and connect with top professionals effortlessly.
          </Typography>
          <Button
            variant="contained"
            color="primary"
            onClick={() => navigate("/")}
            sx={{ mt: 4, px: 4, py: 1.5, fontSize: "1.2rem", fontWeight: "bold", borderRadius: 3 }}
          >
            Get Started
          </Button>
        </Box>

        {/* Features Section */}
        <Grid container spacing={3} justifyContent="center">
          <Grid item xs={12} sm={6} md={4}>
            <Card sx={{ p: 3, borderRadius: 3, boxShadow: 3 }}>
              <CardContent sx={{ textAlign: "center" }}>
                <WorkOutlineIcon fontSize="large" color="primary" />
                <Typography variant="h5" fontWeight="bold" gutterBottom>
                  Job Posting
                </Typography>
                <Typography variant="body1" color="textSecondary">
                  Easily post job openings and attract the right candidates.
                </Typography>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} sm={6} md={4}>
            <Card sx={{ p: 3, borderRadius: 3, boxShadow: 3 }}>
              <CardContent sx={{ textAlign: "center" }}>
                <CheckCircleOutlineIcon fontSize="large" color="primary" />
                <Typography variant="h5" fontWeight="bold" gutterBottom>
                  Smart Filtering
                </Typography>
                <Typography variant="body1" color="textSecondary">
                  AI-powered matching to find the best candidates for your job.
                </Typography>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} sm={6} md={4}>
            <Card sx={{ p: 3, borderRadius: 3, boxShadow: 3 }}>
              <CardContent sx={{ textAlign: "center" }}>
                <SupportAgentIcon fontSize="large" color="primary" />
                <Typography variant="h5" fontWeight="bold" gutterBottom>
                  24/7 Support
                </Typography>
                <Typography variant="body1" color="textSecondary">
                  Get assistance anytime with our dedicated customer support.
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default Welcome;
