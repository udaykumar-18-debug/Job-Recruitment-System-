import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Footer from "../components/Footer.js";

import {
  Container, Paper, TextField, Button, MenuItem, Select, Typography, FormControl, InputLabel, Box
} from "@mui/material";


const RecruiterSignUp = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    FirstName: "",
    MiddleName: "",
    LastName: "",
    Role: "recruiter",
    Gender: "",
    Nationality: "",
    State: "",
    Pincode: "",
    Email: "",
    Password: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      // Send a POST request to your backend
      const response = await fetch("http://localhost:5000/api/users", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
    });
    

      const data = await response.json();

      if (response.ok) {
        alert("Account created successfully!");
        navigate("/login");
      } else {
        alert(data.error || "Failed to create account");
      }
    } catch (error) {
      alert("An error occurred. Please try again.");
      console.error("Error:", error);
    }
  };

  return (
    <Box sx={{ minHeight: "100vh", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
      <Container maxWidth="sm" sx={{ flexGrow: 1, position: "relative" }}>

        {/* Back Button - Positioned Correctly on the Left Corner */}
        <Box sx={{ position: "fixed", top: 16, left: 16, zIndex: 1000 }}>
          <Button
            variant="contained"
            onClick={() => navigate(-1)}
            sx={{
              backgroundColor: "#1565c0",
              "&:hover": { backgroundColor: "#0d47a1" }
            }}
          >
            Back
          </Button>
        </Box>

        <Paper
          elevation={8}
          sx={{ p: 4, borderRadius: 3, mt: 6, bgcolor: "#ffffff", boxShadow: "0px 4px 20px rgba(0, 0, 0, 0.1)" }}
        >
          <Typography variant="h5" fontWeight="bold" align="center" color="primary" gutterBottom>
            Sign Up
          </Typography>
          <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            <TextField label="First Name" name="FirstName" onChange={handleChange} required fullWidth variant="outlined" />
            <TextField label="Middle Name" name="MiddleName" onChange={handleChange} fullWidth variant="outlined" />
            <TextField label="Last Name" name="LastName" onChange={handleChange} required fullWidth variant="outlined" />

            <FormControl fullWidth variant="outlined">
              <InputLabel>Role</InputLabel>
              <Select name="Role" value={formData.Role} onChange={handleChange} label="Role">
                <MenuItem value="recruiter">Recruiter</MenuItem>
                <MenuItem value="employer">Employer</MenuItem>
              </Select>
            </FormControl>

            <TextField label="Gender" name="Gender" onChange={handleChange} required fullWidth variant="outlined" />
            <TextField label="Nationality" name="Nationality" onChange={handleChange} required fullWidth variant="outlined" />
            <TextField label="State" name="State" onChange={handleChange} required fullWidth variant="outlined" />
            <TextField label="Pincode" name="Pincode" onChange={handleChange} required fullWidth variant="outlined" />
            <TextField label="Email" name="Email" type="email" onChange={handleChange} required fullWidth variant="outlined" />
            <TextField label="Password" name="Password" type="password" onChange={handleChange} required fullWidth variant="outlined" />

            <Button
              type="submit"
              variant="contained"
              fullWidth
              sx={{
                backgroundColor: "#1565c0",
                "&:hover": { backgroundColor: "#0d47a1" },
                py: 1.5,
                fontSize: "1rem",
                borderRadius: 2
              }}
            >
              Sign Up
            </Button>
          </form>

          <Typography variant="body2" align="center" sx={{ mt: 2 }}>
            Already have an account?{" "}
            <Link to="/login" style={{ color: "#1565c0", textDecoration: "none", fontWeight: "bold" }}>
              Sign In
            </Link>
          </Typography>
        </Paper>
      </Container>

      {/* Footer */}
      <Footer />
    </Box>
  );
};

export default RecruiterSignUp;