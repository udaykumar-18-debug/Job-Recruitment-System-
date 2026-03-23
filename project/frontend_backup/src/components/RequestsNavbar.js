import React from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { AppBar, Toolbar, Typography, Button } from "@mui/material";

const RequestsNavbar = () => {
  const navigate = useNavigate();
  const location = useLocation(); // Get the current route location

  const isAuthenticated = !!localStorage.getItem("token");

  // Handle logout
  const handleLogout = () => {
    // Clear all relevant data from localStorage
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    localStorage.removeItem("email");

    // Redirect to the Welcome page (/)
    navigate("/");
  };

  // Customize navbar for the AppliedApplications page
  if (location.pathname === "/applied-applications") {
    return (
      <AppBar position="static" color="primary">
        <Toolbar>
          <Typography variant="h6" sx={{ flexGrow: 1 }}>
            Recruitment System
          </Typography>

          {/* Home Button (navigates to /employee) */}
          <Button color="inherit" component={Link} to="/employee">
            Home
          </Button>

          {/* My Account Button (navigates to /my-account) */}
          <Button color="inherit" component={Link} to="/my-account">
            My Account
          </Button>

          {/* Find Work Button (navigates to /requests) */}
          <Button color="inherit" component={Link} to="/requests">
            Find Work
          </Button>
        </Toolbar>
      </AppBar>
    );
  }

  // Customize navbar for the Requests page
  if (location.pathname === "/requests") {
    return (
      <AppBar position="static" color="primary">
        <Toolbar>
          <Typography variant="h6" sx={{ flexGrow: 1 }}>
            Recruitment System
          </Typography>

          {/* Home Button (navigates to /employee) */}
          <Button color="inherit" component={Link} to="/employee">
            Home
          </Button>

          {/* My Account Button (navigates to /my-account) */}
          <Button color="inherit" component={Link} to="/my-account">
            My Account
          </Button>

          {/* Applications Button (navigates to /applied-applications) */}
          <Button color="inherit" component={Link} to="/applied-applications">
            Applications
          </Button>
        </Toolbar>
      </AppBar>
    );
  }

  // Default navbar for other pages
  return (
    <AppBar position="static" color="primary">
      <Toolbar>
        <Typography variant="h6" sx={{ flexGrow: 1 }}>
          Recruitment System
        </Typography>

        {/* Default navigation links */}
        <Button color="inherit" component={Link} to="/my-account">
          My Account
        </Button>
        <Button color="inherit" component={Link} to="/applied-applications">
          Applications
        </Button>
        <Button color="inherit" component={Link} to="/requests">
          Find Work
        </Button>

        {/* Logout/Login Button */}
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

export default RequestsNavbar;