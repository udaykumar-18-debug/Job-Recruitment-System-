import React, { useState } from "react";
import { Container, Typography, TextField, Button, Grid, Paper, Box, Avatar } from "@mui/material";

const teamMembers = [
  { name: "Srinivas", role: "Project Manager", img: "https://via.placeholder.com/100" },
  { name: "Rajeev", role: " Developer", img: "https://via.placeholder.com/100" },
  { name: "Ashish", role: "CEO", img: "https://via.placeholder.com/100" },
];

const AboutContact = () => {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form Submitted", formData);
  };

  return (
    <Container maxWidth="md" sx={{ mt: 6, mb: 6 }}>
      {/* About Section */}
      <Paper elevation={3} sx={{ p: 4, mb: 4 }}>
        <Typography variant="h4" fontWeight="bold" color="primary" gutterBottom>
          About Our Recruitment System
        </Typography>
        <Typography variant="body1" color="textSecondary">
          Our recruitment system connects top talent with leading employers. It simplifies the hiring process by 
          providing an easy-to-use platform for job posting, candidate search, and application tracking.
        </Typography>
      </Paper>

      {/* Team Members Section */}
      <Paper elevation={3} sx={{ p: 4, mb: 4 }}>
        <Typography variant="h4" fontWeight="bold" color="primary" gutterBottom>
          Meet Our Team
        </Typography>
        <Grid container spacing={3} justifyContent="center">
          {teamMembers.map((member, index) => (
            <Grid item xs={12} sm={6} md={4} key={index} textAlign="center">
              <Avatar src={member.img} sx={{ width: 100, height: 100, margin: "auto", mb: 2 }} />
              <Typography variant="h6">{member.name}</Typography>
              <Typography variant="body2" color="textSecondary">{member.role}</Typography>
            </Grid>
          ))}
        </Grid>
      </Paper>

      {/* Contact Details */}
      <Paper elevation={3} sx={{ p: 4, mb: 4 }}>
        <Typography variant="h4" fontWeight="bold" color="primary" gutterBottom>
          Contact Us
        </Typography>
        <Typography variant="body1" color="textSecondary">
          📍 Address: Alliance University - Central Campus, Chikkahadage Cross Chandapura-Anekal, Main Road, Bengaluru, Karnataka 562106
        </Typography>
        <Typography variant="body1" color="textSecondary">
          📞 Phone: +91 8688112195
                            </Typography>
        <Typography variant="body1" color="textSecondary">
          📧 Email: contact@recruitmentsystem.com
        </Typography>
      </Paper>

      {/* Contact Form */}
      <Paper elevation={3} sx={{ p: 4 }}>
        <Typography variant="h4" fontWeight="bold" color="primary" gutterBottom>
          Get in Touch
        </Typography>
        <form onSubmit={handleSubmit}>
          <Grid container spacing={2}>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Your Name"
                variant="outlined"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Your Email"
                variant="outlined"
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Your Message"
                variant="outlined"
                name="message"
                value={formData.message}
                onChange={handleChange}
                multiline
                rows={4}
                required
              />
            </Grid>
          </Grid>
          <Box textAlign="center" mt={2}>
            <Button type="submit" variant="contained" color="primary">
              Send Message
            </Button>
          </Box>
        </form>
      </Paper>
    </Container>
  );
};

export default AboutContact;
