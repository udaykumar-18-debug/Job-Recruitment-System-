import React, { useEffect, useState } from "react";
import axios from "axios";
import {
    Container,
    Typography,
    Card,
    CardContent,
    CircularProgress,
    Grid,
    Button,
    Link as MuiLink,
} from "@mui/material";
import { Link, useNavigate } from "react-router-dom"; // Import Link and useNavigate

const AppliedApplications = () => {
    const [applications, setApplications] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const navigate = useNavigate(); // Initialize useNavigate

    // Fetch applied applications for the logged-in user
    useEffect(() => {
        const fetchAppliedApplications = async () => {
            try {
                const userEmail = localStorage.getItem("email"); // Get the user's email from local storage
                if (!userEmail) {
                    throw new Error("User email not found in local storage");
                }

                const response = await axios.get("http://localhost:5000/api/users/applications", {
                    params: { email: userEmail }
                });

                if (response.data && response.data.length > 0) {
                    setApplications(response.data);
                } else {
                    setError("No applications found");
                }
            } catch (error) {
                setError("Failed to fetch applications");
                console.error("Error fetching applications:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchAppliedApplications();
    }, []);

    // Handle withdrawal of an application
    const handleWithdrawApplication = async (applicationId) => {
        try {
            // Send a DELETE request to the backend
            await axios.delete(`http://localhost:5000/api/users/applications/${applicationId}`);

            // Remove the deleted application from the state
            setApplications(applications.filter(app => app._id !== applicationId));

            alert("Application withdrawn successfully!");
        } catch (error) {
            console.error("Error withdrawing application:", error);
            alert("Failed to withdraw application. Please try again.");
        }
    };

    if (loading) {
        return (
            <Container sx={{ textAlign: "center", mt: 5 }}>
                <CircularProgress />
                <Typography variant="h6" mt={2}>Loading...</Typography>
            </Container>
        );
    }

    if (error) {
        return (
            <Container sx={{ textAlign: "center", mt: 5 }}>
                <Typography color="error" variant="h6">{error}</Typography>
                <Button variant="contained" color="primary" onClick={() => window.location.reload()} sx={{ mt: 2 }}>Retry</Button>
            </Container>
        );
    }

    return (
        <Container sx={{ mt: 5 }}>
            {/* Change "Applied Applications" to "Find Job" and make it clickable */}
            <Typography variant="h4" gutterBottom>
                <MuiLink
                    component={Link}
                    to="/requests"
                    sx={{ textDecoration: "none", color: "inherit", cursor: "pointer" }}
                >
                    Find Job
                </MuiLink>
            </Typography>

            <Grid container spacing={3}>
                {applications.map((application) => (
                    <Grid item xs={12} sm={6} md={4} key={application._id}>
                        <Card sx={{ p: 2 }}>
                            <CardContent>
                                <Typography variant="h6" gutterBottom>Application Details</Typography>
                                <Typography><strong>Full Name:</strong> {application.fullName}</Typography>
                                <Typography><strong>Email:</strong> {application.email}</Typography>
                                <Typography><strong>Contact Number:</strong> {application.contactNumber}</Typography>
                                <Typography><strong>Applied On:</strong> {new Date(application.createdAt).toLocaleDateString()}</Typography>

                                <Typography variant="h6" gutterBottom sx={{ mt: 2 }}>Job Details</Typography>
                                <Typography><strong>Role:</strong> {application.jobDetails?.roles}</Typography>
                                <Typography><strong>Company:</strong> {application.jobDetails?.companyName}</Typography>
                                <Typography><strong>Location:</strong> {application.jobDetails?.companyLocation}</Typography>
                                <Typography><strong>Experience:</strong> {application.jobDetails?.experience}</Typography>
                                <Typography><strong>Employment Types:</strong> {application.jobDetails?.employmentTypes?.join(", ")}</Typography>
                                <Typography><strong>Hiring Time:</strong> {application.jobDetails?.hiringTime}</Typography>
                                <Typography><strong>Additional Info:</strong> {application.jobDetails?.additionalInfo}</Typography>

                                <Button
                                    variant="contained"
                                    color="error" // Red color for withdrawal
                                    sx={{ mt: 2 }}
                                    onClick={() => handleWithdrawApplication(application._id)} // Handle withdrawal
                                >
                                    Withdraw Application
                                </Button>
                            </CardContent>
                        </Card>
                    </Grid>
                ))}
            </Grid>
        </Container>
    );
};

export default AppliedApplications;