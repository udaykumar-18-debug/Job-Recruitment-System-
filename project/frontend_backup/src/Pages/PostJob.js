import React, { useState, useEffect } from "react";
import {
    TextField,
    Button,
    Checkbox,
    FormControlLabel,
    Grid,
    Typography,
    Paper,
    List,
    ListItem,
    ListItemText,
    IconButton,
} from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import { useNavigate } from "react-router-dom";

const PostJob = () => {
    const navigate = useNavigate();
    const userEmail = localStorage.getItem("email") || ""; // Get the logged-in user's email

    const [formData, setFormData] = useState({
        email: userEmail, // Use email instead of userId
        fullName: "",
        phone: "",
        linkedIn: "",
        companyName: "",
        companyWebsite: "",
        industryType: "",
        companySize: "",
        companyLocation: "",
        roles: "",
        employmentTypes: [],
        hiringTime: "",
        experience: "",
        platforms: "",
        additionalInfo: "",
    });

    const [jobs, setJobs] = useState([]);
    const [showForm, setShowForm] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    // Fetch jobs posted by the user
    const fetchJobs = async () => {
        setLoading(true);
        try {
            const response = await fetch(`http://localhost:5000/api/users/job?email=${userEmail}`);
            if (response.ok) {
                const data = await response.json();
                setJobs(data);
                setError("");
            } else {
                setError("Failed to fetch jobs");
            }
        } catch (error) {
            setError("An error occurred while fetching jobs.");
            console.error("Error fetching jobs:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (!showForm) {
            fetchJobs(); // Fetch jobs when showing the list
        }
    }, [showForm]);

    // Handle form input changes
    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        if (type === "checkbox") {
            setFormData((prevData) => ({
                ...prevData,
                employmentTypes: checked
                    ? [...prevData.employmentTypes, value]
                    : prevData.employmentTypes.filter((item) => item !== value),
            }));
        } else {
            setFormData({ ...formData, [name]: value });
        }
    };

    // Handle form submission
    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const response = await fetch(`http://localhost:5000/api/users/jobs`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(formData), // Include email in the request body
            });

            if (response.ok) {
                setShowForm(false);
                fetchJobs(); // Refresh job list
            } else {
                setError("Failed to post job. Please try again.");
            }
        } catch (error) {
            setError("An error occurred while posting the job.");
            console.error("Error posting job:", error);
        } finally {
            setLoading(false);
        }
    };

    // Delete job
    const handleDelete = async (jobId) => {
        const confirmDelete = window.confirm("Are you sure you want to delete this job?");
        if (!confirmDelete) return;

        setLoading(true);
        try {
            const response = await fetch(`http://localhost:5000/api/users/jobs/${jobId}?email=${userEmail}`, {
                method: "DELETE",
            });

            if (response.ok) {
                setJobs(jobs.filter((job) => job._id !== jobId)); // Remove the deleted job from the list
                setError("");
            } else {
                setError("Failed to delete job. Please try again.");
            }
        } catch (error) {
            setError("An error occurred while deleting the job.");
            console.error("Error deleting job:", error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <Paper elevation={3} sx={{ maxWidth: 600, mx: "auto", p: 3, position: "relative" }}>
            <Button
                variant="contained"
                onClick={() => navigate(-1)}
                sx={{
                    position: "absolute",
                    top: 16,
                    left: 16,
                    zIndex: 10,
                    backgroundColor: "#1565c0",
                    "&:hover": { backgroundColor: "#0d47a1" },
                }}
            >
                Back
            </Button>

            <Typography variant="h5" gutterBottom sx={{ textAlign: "center", mb: 2 }}>
                Recruiter Registration & Job Posting
            </Typography>

            <Button
                variant="contained"
                color="primary"
                fullWidth
                onClick={() => setShowForm(!showForm)}
                disabled={loading}
            >
                {showForm ? "View Job List" : "Post a New Job"}
            </Button>

            {error && (
                <Typography color="error" sx={{ mt: 2, textAlign: "center" }}>
                    {error}
                </Typography>
            )}

            {showForm ? (
                <form onSubmit={handleSubmit} style={{ marginTop: 16 }}>
                    <Grid container spacing={2}>
                        {Object.keys(formData).map(
                            (key) =>
                                key !== "employmentTypes" && key !== "email" && (
                                    <Grid item xs={12} key={key}>
                                        <TextField
                                            fullWidth
                                            label={key.replace(/([A-Z])/g, " $1").trim()}
                                            name={key}
                                            value={formData[key]}
                                            onChange={handleChange}
                                            variant="outlined"
                                            required={
                                                key !== "linkedIn" &&
                                                key !== "companyWebsite" &&
                                                key !== "platforms" &&
                                                key !== "additionalInfo"
                                            }
                                            disabled={loading}
                                        />
                                    </Grid>
                                )
                        )}
                        <Grid item xs={12}>
                            {["Full-time", "Part-time", "Contract", "Internship"].map((type) => (
                                <FormControlLabel
                                    key={type}
                                    control={
                                        <Checkbox
                                            value={type}
                                            checked={formData.employmentTypes.includes(type)}
                                            onChange={handleChange}
                                            disabled={loading}
                                        />
                                    }
                                    label={type}
                                />
                            ))}
                        </Grid>
                        <Grid item xs={12}>
                            <Button
                                type="submit"
                                variant="contained"
                                color="success"
                                fullWidth
                                disabled={loading}
                            >
                                {loading ? "Submitting..." : "Submit"}
                            </Button>
                        </Grid>
                    </Grid>
                </form>
            ) : (
                <div style={{ marginTop: 16 }}>
                    <Typography variant="h6">List of Jobs</Typography>
                    {loading ? (
                        <Typography>Loading jobs...</Typography>
                    ) : jobs.length === 0 ? (
                        <Typography>No jobs posted yet.</Typography>
                    ) : (
                        <List>
                            {jobs.map((job) => (
                                <ListItem
                                    key={job._id}
                                    secondaryAction={
                                        <IconButton
                                            edge="end"
                                            color="error"
                                            onClick={() => handleDelete(job._id)}
                                            disabled={loading}
                                        >
                                            <DeleteIcon />
                                        </IconButton>
                                    }
                                >
                                    <ListItemText primary={`${job.roles} at ${job.companyName}`} />
                                </ListItem>
                            ))}
                        </List>
                    )}
                </div>
            )}
        </Paper>
    );
};

export default PostJob;
