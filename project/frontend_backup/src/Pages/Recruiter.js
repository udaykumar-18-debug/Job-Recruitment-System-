import React from "react";
import { useNavigate } from "react-router-dom";
import { Container, Typography, Grid, Card, CardActionArea, CardContent, Box } from "@mui/material";
import AboutContact from "./AboutContact.js"; // Import the AboutContact Component

const Recruiter = () => {
  const navigate = useNavigate();

  return (
    <Box sx={{ minHeight: "100vh", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
      <Container maxWidth="md" sx={{ flexGrow: 1, textAlign: "center", mt: 6 }}>
        <Typography variant="h3" fontWeight="bold" color="primary" gutterBottom>
          Welcome to the Recruiter
        </Typography>
        <Typography variant="subtitle1" color="textSecondary" mb={4}>
          Find top talent or your dream job with ease.
        </Typography>

        <Grid container spacing={4} justifyContent="center">
          {[
            { title: "Post a Job", description: "Recruit the best candidates easily.", path: "/post-job" },
            { title: "My Account", description: "Manage your profile and preferences.", path: "/my-account" },
            { title: "Manage Applications", description: "View and manage job applications.", path: "/recruiter-applications" }
          ].map((item, index) => (
            <Grid item xs={12} sm={6} md={4} key={index}>
              <Card
                sx={{
                  boxShadow: 4,
                  borderRadius: 3,
                  transition: "0.3s",
                  "&:hover": { backgroundColor: "#e3f2fd", transform: "scale(1.05)" }
                }}
              >
                <CardActionArea onClick={() => navigate(item.path)}>
                  <CardContent sx={{ textAlign: "center", py: 3 }}>
                    <Typography variant="h6" fontWeight="bold" color="primary">
                      {item.title}
                    </Typography>
                    <Typography variant="body2" color="textSecondary" sx={{ mt: 1 }}>
                      {item.description}
                    </Typography>
                  </CardContent>
                </CardActionArea>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>

      {/* About & Contact Us Section */}
      <AboutContact />
    </Box>
  );
};

export default Recruiter;