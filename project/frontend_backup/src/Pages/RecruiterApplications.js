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
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Paper,
} from "@mui/material";
import { Link } from "react-router-dom"; 

const RecruiterApplications = () => {
    const [applications, setApplications] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [selectedApplication, setSelectedApplication] = useState(null); // Track selected application

    // Fetch applications for the recruiter's posted jobs
    useEffect(() => {
        const fetchRecruiterApplications = async () => {
            try {
                const recruiterEmail = localStorage.getItem("email"); // Get the recruiter's email from local storage
                if (!recruiterEmail) {
                    throw new Error("Recruiter email not found in local storage");
                }

                const response = await axios.get("http://localhost:5000/api/recruiters/applications", {
                    params: { email: recruiterEmail }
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

        fetchRecruiterApplications();
    }, []);

    // Handle click on application card
    const handleApplicationClick = (application) => {
        setSelectedApplication(application);
    };

    // Handle back button click
    const handleBackClick = () => {
        setSelectedApplication(null);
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
            <Typography variant="h4" gutterBottom>Applications for Your Jobs</Typography>

            {selectedApplication ? (
                // Display full application data in table form
                <Card sx={{ p: 2 }}>
                    <CardContent>
                        <Typography variant="h6" gutterBottom>Application Details</Typography>
                        <TableContainer component={Paper}>
                            <Table>
                                <TableHead>
                                    <TableRow>
                                        <TableCell><strong>Field</strong></TableCell>
                                        <TableCell><strong>Value</strong></TableCell>
                                    </TableRow>
                                </TableHead>
                                <TableBody>
                                    <TableRow>
                                        <TableCell>Full Name</TableCell>
                                        <TableCell>{selectedApplication.fullName}</TableCell>
                                    </TableRow>
                                    <TableRow>
                                        <TableCell>Email</TableCell>
                                        <TableCell>{selectedApplication.email}</TableCell>
                                    </TableRow>
                                    <TableRow>
                                        <TableCell>Contact Number</TableCell>
                                        <TableCell>{selectedApplication.contactNumber}</TableCell>
                                    </TableRow>
                                    <TableRow>
                                        <TableCell>Work Experience</TableCell>
                                        <TableCell>{selectedApplication.workExperience}</TableCell>
                                    </TableRow>
                                    <TableRow>
                                        <TableCell>Technical Skills</TableCell>
                                        <TableCell>{selectedApplication.technicalSkills}</TableCell>
                                    </TableRow>
                                    <TableRow>
                                        <TableCell>Address</TableCell>
                                        <TableCell>{selectedApplication.address}</TableCell>
                                    </TableRow>
                                    <TableRow>
                                        <TableCell>City</TableCell>
                                        <TableCell>{selectedApplication.city}</TableCell>
                                    </TableRow>
                                    <TableRow>
                                        <TableCell>State</TableCell>
                                        <TableCell>{selectedApplication.state}</TableCell>
                                    </TableRow>
                                    <TableRow>
                                        <TableCell>Pincode</TableCell>
                                        <TableCell>{selectedApplication.pincode}</TableCell>
                                    </TableRow>
                                    <TableRow>
                                        <TableCell>Nationality</TableCell>
                                        <TableCell>{selectedApplication.nationality}</TableCell>
                                    </TableRow>
                                    <TableRow>
                                        <TableCell>10th School Name</TableCell>
                                        <TableCell>{selectedApplication.tenthSchoolName}</TableCell>
                                    </TableRow>
                                    <TableRow>
                                        <TableCell>10th Board</TableCell>
                                        <TableCell>{selectedApplication.tenthBoard}</TableCell>
                                    </TableRow>
                                    <TableRow>
                                        <TableCell>10th Percentage</TableCell>
                                        <TableCell>{selectedApplication.tenthPercentage}</TableCell>
                                    </TableRow>
                                    <TableRow>
                                        <TableCell>10th Year of Passing</TableCell>
                                        <TableCell>{selectedApplication.tenthYearOfPassing}</TableCell>
                                    </TableRow>
                                    <TableRow>
                                        <TableCell>12th College Name</TableCell>
                                        <TableCell>{selectedApplication.twelfthCollegeName}</TableCell>
                                    </TableRow>
                                    <TableRow>
                                        <TableCell>12th Board</TableCell>
                                        <TableCell>{selectedApplication.twelfthBoard}</TableCell>
                                    </TableRow>
                                    <TableRow>
                                        <TableCell>12th Percentage</TableCell>
                                        <TableCell>{selectedApplication.twelfthPercentage}</TableCell>
                                    </TableRow>
                                    <TableRow>
                                        <TableCell>12th Year of Passing</TableCell>
                                        <TableCell>{selectedApplication.twelfthYearOfPassing}</TableCell>
                                    </TableRow>
                                    <TableRow>
                                        <TableCell>Undergraduate Course</TableCell>
                                        <TableCell>{selectedApplication.undergraduateCourse}</TableCell>
                                    </TableRow>
                                    <TableRow>
                                        <TableCell>Undergraduate University</TableCell>
                                        <TableCell>{selectedApplication.undergraduateUniversity}</TableCell>
                                    </TableRow>
                                    <TableRow>
                                        <TableCell>Undergraduate Percentage</TableCell>
                                        <TableCell>{selectedApplication.undergraduatePercentage}</TableCell>
                                    </TableRow>
                                    <TableRow>
                                        <TableCell>Undergraduate Year of Passing</TableCell>
                                        <TableCell>{selectedApplication.undergraduateYearOfPassing}</TableCell>
                                    </TableRow>
                                    <TableRow>
                                        <TableCell>Higher Graduation Course</TableCell>
                                        <TableCell>{selectedApplication.higherGraduationCourse}</TableCell>
                                    </TableRow>
                                    <TableRow>
                                        <TableCell>Higher Graduation University</TableCell>
                                        <TableCell>{selectedApplication.higherGraduationUniversity}</TableCell>
                                    </TableRow>
                                    <TableRow>
                                        <TableCell>Higher Graduation Percentage</TableCell>
                                        <TableCell>{selectedApplication.higherGraduationPercentage}</TableCell>
                                    </TableRow>
                                    <TableRow>
                                        <TableCell>Higher Graduation Year of Passing</TableCell>
                                        <TableCell>{selectedApplication.higherGraduationYearOfPassing}</TableCell>
                                    </TableRow>
                                    <TableRow>
                                        <TableCell>Certifications</TableCell>
                                        <TableCell>{selectedApplication.certifications}</TableCell>
                                    </TableRow>
                                    <TableRow>
                                        <TableCell>Languages Known</TableCell>
                                        <TableCell>{selectedApplication.languagesKnown}</TableCell>
                                    </TableRow>
                                    <TableRow>
                                        <TableCell>Hobbies/Interests</TableCell>
                                        <TableCell>{selectedApplication.hobbiesInterests}</TableCell>
                                    </TableRow>
                                    <TableRow>
                                        <TableCell>Resume</TableCell>
                                        <TableCell>
                                            <Link href={`http://localhost:5000/${selectedApplication.attachment}`} target="_blank" rel="noopener">Download Resume</Link>
                                        </TableCell>
                                    </TableRow>
                                </TableBody>
                            </Table>
                        </TableContainer>

                        {/* Back Button */}
                        <Button
                            variant="contained"
                            color="primary"
                            sx={{ mt: 2 }}
                            onClick={handleBackClick}
                        >
                            Back
                        </Button>
                    </CardContent>
                </Card>
            ) : (
                // Display applications in card view
                <Grid container spacing={3}>
                    {applications.map((jobApplication, index) => (
                        <Grid item xs={12} key={index}>
                            <Card sx={{ p: 2 }}>
                                <CardContent>
                                    <Typography variant="h6" gutterBottom>Job: {jobApplication.job.roles}</Typography>
                                    <Typography><strong>Company:</strong> {jobApplication.job.companyName}</Typography>
                                    <Typography><strong>Location:</strong> {jobApplication.job.companyLocation}</Typography>
                                    <Typography><strong>Experience:</strong> {jobApplication.job.experience}</Typography>
                                    <Typography><strong>Employment Types:</strong> {jobApplication.job.employmentTypes.join(", ")}</Typography>
                                    <Typography><strong>Hiring Time:</strong> {jobApplication.job.hiringTime}</Typography>
                                    <Typography><strong>Additional Info:</strong> {jobApplication.job.additionalInfo}</Typography>

                                    <Typography variant="h6" gutterBottom sx={{ mt: 2 }}>Applications</Typography>
                                    {jobApplication.applications.map((application, appIndex) => (
                                        <Card key={appIndex} sx={{ mb: 2, p: 2, cursor: "pointer" }} onClick={() => handleApplicationClick(application)}>
                                            <CardContent>
                                                <Typography><strong>Full Name:</strong> {application.fullName}</Typography>
                                                <Typography><strong>Email:</strong> {application.email}</Typography>
                                                <Typography><strong>Contact Number:</strong> {application.contactNumber}</Typography>
                                                <Typography><strong>Applied On:</strong> {new Date(application.createdAt).toLocaleDateString()}</Typography>
                                            </CardContent>
                                        </Card>
                                    ))}
                                </CardContent>
                            </Card>
                        </Grid>
                    ))}
                </Grid>
            )}
        </Container>
    );
};

export default RecruiterApplications;