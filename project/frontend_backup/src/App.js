import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { CssBaseline, Box } from "@mui/material";
import Navbar from "./components/Navbar.js";
import RequestsNavbar from "./components/RequestsNavbar.js";
import { ThemeProvider, createTheme } from "@mui/material";
import Footer from './components/Footer.js';
import AboutContact from './Pages/AboutContact.js';
import SignIn from "./Pages/SignIn.js";
import Login from "./Pages/LoginIn.js";
import PostJob from "./Pages/PostJob.js";
import MyAccount from "./Pages/MyAccount.js";
import Requests from "./Pages/Requests.js";
import ResetPassword from "./Pages/ResetPassword.js";
import RecruiterApplications from "./Pages/RecruiterApplications.js";
import AppliedApplications from "./Pages/AppliedApplications.js";
import ProtectedRoute from "./components/ProtectedRoute.js";
import Recruiter from "./Pages/Recruiter.js";
import Welcome from "./Pages/Welcome.js"; 
import Employee from "./Pages/Employee.js";

const theme = createTheme();

// Layout Component for Pages with Navbar and Footer
const Layout = ({ children, useRequestsNavbar = false }) => {
    return (
        <Box sx={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
            {useRequestsNavbar ? <RequestsNavbar /> : <Navbar />} {/* Conditionally render Navbar or RequestsNavbar */}
            <Box sx={{ flex: 1 }}>{children}</Box>
            <Footer />
        </Box>
    );
};

// Main App Component
const App = () => {
    return (
        <ThemeProvider theme={theme}>
            <Router>
                <CssBaseline />
                <Routes>
                    {/* Public Routes */}
                    <Route path="/" element={<Layout><Welcome /></Layout>} /> {/* Welcome page is public */}
                    <Route path="/signin" element={<SignIn />} />
                    <Route path="/login" element={<Login />} />
                    <Route path="/reset-password" element={<ResetPassword />} />

                    {/* Protected Routes */}
                    <Route element={<ProtectedRoute />}>
                        <Route path="/Recruiter" element={<Layout useNavbar><Recruiter /></Layout>} />
                        <Route path="/post-job" element={<Layout><PostJob /></Layout>} />
                        <Route path="/my-account" element={<Layout><MyAccount /></Layout>} />
                        <Route path="/requests" element={<Layout useRequestsNavbar><Requests /></Layout>} />
                        <Route path="/recruiter-applications" element={<Layout><RecruiterApplications /></Layout>} />
                        <Route path="/about-contact" element={<Layout><AboutContact /></Layout>} />
                        <Route path="/applied-applications" element={<Layout useRequestsNavbar><AppliedApplications /></Layout>} />
                        <Route path="/employee" element={<Layout useRequestsNavbar><Employee /></Layout>} />
                    </Route>
                </Routes>
            </Router>
        </ThemeProvider>
    );
};

export default App;