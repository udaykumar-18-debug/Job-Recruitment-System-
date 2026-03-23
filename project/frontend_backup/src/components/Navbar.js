import React from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { AppBar, Toolbar, Typography, Button } from "@mui/material";

const Navbar = () => {
  const location = useLocation();
  const navigate = useNavigate();

  // Hide navbar on SignIn, Login, and Requests pages
  if (
    location.pathname === "/signin" ||
    location.pathname === "/login" ||
    location.pathname === "/requests"
  ) {
    return null;
  }

  // Simplified navbar for the Welcome page
  if (location.pathname === "/") {
    return (
      <AppBar position="static" color="primary">
        <Toolbar>
          <Typography variant="h6" sx={{ flexGrow: 1 }}>
            Recruitment System
          </Typography>
          {/* Get Started Button */}
          <Button color="inherit" component={Link} to="/login">
            Get Started
          </Button>
        </Toolbar>
      </AppBar>
    );
  }

  const isAuthenticated = !!localStorage.getItem("token");

  // Handle Logout
  const handleLogout = () => {
    // Clear all locally stored data
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    localStorage.removeItem("email");

    // Navigate to the Welcome page (/)
    navigate("/");
  };

  // Handle Home button click
  const handleHomeClick = () => {
    if (location.pathname === "/my-account") {
      navigate(-1); // Navigate to the previous page
    } else if (location.pathname === "/recruiter-applications") {
      navigate("/Recruiter"); // Navigate to /Recruiter on RecruiterApplications page
    } else {
      navigate("/"); // Navigate to the home page
    }
  };

  let navLinks = [
    { path: "/post-job", label: "Post a Job" },
    { path: "/my-account", label: "My Account" },
    { path: "/recruiter-applications", label: "Applications" },
  ];

  // Remove Applications button for the RecruiterApplications page
  if (location.pathname === "/recruiter-applications") {
    navLinks = navLinks.filter((link) => link.path !== "/recruiter-applications");
  }

  // Customize navbar for the PostJob page
  if (location.pathname === "/post-job") {
    return (
      <AppBar position="static" color="primary">
        <Toolbar>
          <Typography variant="h6" sx={{ flexGrow: 1 }}>
            Recruitment System
          </Typography>
          {/* Home Text (navigates to /Recruiter) */}
          <Button color="inherit" component={Link} to="/Recruiter">
            Home
          </Button>
          {/* My Account Button */}
          <Button color="inherit" component={Link} to="/my-account">
            My Account
          </Button>
          {/* Applications Button */}
          <Button color="inherit" component={Link} to="/recruiter-applications">
            Applications
          </Button>
        </Toolbar>
      </AppBar>
    );
  }

  if (location.pathname === "/my-account") {
    navLinks = [{ path: "", label: "|" }];
  }

  return (
    <AppBar position="static" color="primary">
      <Toolbar>
        <Typography variant="h6" sx={{ flexGrow: 1 }}>
          Recruitment System
        </Typography>
        {/* Conditionally render Home button (not for Recruiter page) */}
        {location.pathname !== "/Recruiter" && (
          <Button color="inherit" onClick={handleHomeClick}>
            Home
          </Button>
        )}
        {navLinks.map((link) => (
          <Button key={link.path} color="inherit" component={Link} to={link.path}>
            {link.label}
          </Button>
        ))}
        {isAuthenticated ? (
          <Button color="inherit" onClick={handleLogout}>
            Logout
          </Button>
        ) : (
          <Button color="inherit" component={Link} to="/login">
            Login
          </Button>
        )}
      </Toolbar>
    </AppBar>
  );
};

export default Navbar;