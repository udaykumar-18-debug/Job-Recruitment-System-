import React, { useEffect, useState } from 'react';
import axios from 'axios';
import {
    Container,
    Typography,
    Button,
    Card,
    CardContent,
    CircularProgress,
    Grid,
    Link,
    Modal,
    Box,
    TextField,
} from '@mui/material';
import { makeStyles } from '@mui/styles';

// Custom styles for the modal
const useStyles = makeStyles((theme) => ({
    modalBox: {
        position: 'absolute',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        width: 600,
        maxHeight: '80vh', // Set a maximum height for the modal
        overflowY: 'auto', // Enable vertical scrolling
        backgroundColor: 'white',
        padding: theme.spacing(4),
        boxShadow: theme.shadows[5],
        borderRadius: theme.shape.borderRadius, // Optional: Add some border radius
        margin: theme.spacing(2), // Optional: Add some margin
    },
}));

const Request = () => {
    const classes = useStyles();
    const [jobs, setJobs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedJob, setSelectedJob] = useState(null);
    const [formData, setFormData] = useState({
        fullName: '',
        dateOfBirth: '',
        age: '',
        gender: '',
        fatherName: '',
        motherName: '',
        contactNumber: '',
        alternateContactNumber: '',
        email: '',
        address: '',
        city: '',
        state: '',
        pincode: '',
        nationality: '',
        tenthSchoolName: '',
        tenthBoard: '',
        tenthPercentage: '',
        tenthYearOfPassing: '',
        twelfthCollegeName: '',
        twelfthBoard: '',
        twelfthPercentage: '',
        twelfthYearOfPassing: '',
        undergraduateCourse: '',
        undergraduateUniversity: '',
        undergraduatePercentage: '',
        undergraduateYearOfPassing: '',
        higherGraduationCourse: '',
        higherGraduationUniversity: '',
        higherGraduationPercentage: '',
        higherGraduationYearOfPassing: '',
        workExperience: '',
        technicalSkills: '',
        certifications: '',
        languagesKnown: '',
        hobbiesInterests: '',
        jobId: '', // Added jobId to store the selected job's ID
        jobEmail: '', // Added jobEmail to store the selected job's email
        attachment: null, // Added to store the selected file
    });

    // Fetch jobs from the backend
    const fetchJobs = async () => {
        try {
            const response = await axios.get('http://localhost:5000/api/jobs');
            setJobs(response.data);
        } catch (error) {
            setError('Failed to fetch jobs');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchJobs();
    }, []);

    // Handle Apply button click
    const handleApplyClick = (job) => {
        setSelectedJob(job);
        setFormData({
            ...formData,
            jobId: job._id, // Set the job ID
            jobEmail: job.email, // Set the job poster's email
        });
        setIsModalOpen(true);
    };

    // Close the modal and reset form data
    const handleCloseModal = () => {
        setIsModalOpen(false);
        setSelectedJob(null);
        setFormData({
            fullName: '',
            dateOfBirth: '',
            age: '',
            gender: '',
            fatherName: '',
            motherName: '',
            contactNumber: '',
            alternateContactNumber: '',
            email: '',
            address: '',
            city: '',
            state: '',
            pincode: '',
            nationality: '',
            tenthSchoolName: '',
            tenthBoard: '',
            tenthPercentage: '',
            tenthYearOfPassing: '',
            twelfthCollegeName: '',
            twelfthBoard: '',
            twelfthPercentage: '',
            twelfthYearOfPassing: '',
            undergraduateCourse: '',
            undergraduateUniversity: '',
            undergraduatePercentage: '',
            undergraduateYearOfPassing: '',
            higherGraduationCourse: '',
            higherGraduationUniversity: '',
            higherGraduationPercentage: '',
            higherGraduationYearOfPassing: '',
            workExperience: '',
            technicalSkills: '',
            certifications: '',
            languagesKnown: '',
            hobbiesInterests: '',
            jobId: '',
            jobEmail: '',
            attachment: null, // Reset the attachment field
        });
    };

    // Handle input changes in the form
    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    };

    // Handle file input change
    const handleFileChange = (e) => {
        const file = e.target.files[0];
        setFormData({ ...formData, attachment: file });
    };

    // Handle form submission
    const handleSubmit = async () => {
        try {
            // Log the data being sent (for debugging)
            console.log('Submitting application with data:', formData);

            // Create a FormData object to handle file uploads
            const formDataToSend = new FormData();
            formDataToSend.append('fullName', formData.fullName);
            formDataToSend.append('dateOfBirth', formData.dateOfBirth);
            formDataToSend.append('age', formData.age);
            formDataToSend.append('gender', formData.gender);
            formDataToSend.append('fatherName', formData.fatherName);
            formDataToSend.append('motherName', formData.motherName);
            formDataToSend.append('contactNumber', formData.contactNumber);
            formDataToSend.append('alternateContactNumber', formData.alternateContactNumber);
            formDataToSend.append('email', formData.email);
            formDataToSend.append('address', formData.address);
            formDataToSend.append('city', formData.city);
            formDataToSend.append('state', formData.state);
            formDataToSend.append('pincode', formData.pincode);
            formDataToSend.append('nationality', formData.nationality);
            formDataToSend.append('tenthSchoolName', formData.tenthSchoolName);
            formDataToSend.append('tenthBoard', formData.tenthBoard);
            formDataToSend.append('tenthPercentage', formData.tenthPercentage);
            formDataToSend.append('tenthYearOfPassing', formData.tenthYearOfPassing);
            formDataToSend.append('twelfthCollegeName', formData.twelfthCollegeName);
            formDataToSend.append('twelfthBoard', formData.twelfthBoard);
            formDataToSend.append('twelfthPercentage', formData.twelfthPercentage);
            formDataToSend.append('twelfthYearOfPassing', formData.twelfthYearOfPassing);
            formDataToSend.append('undergraduateCourse', formData.undergraduateCourse);
            formDataToSend.append('undergraduateUniversity', formData.undergraduateUniversity);
            formDataToSend.append('undergraduatePercentage', formData.undergraduatePercentage);
            formDataToSend.append('undergraduateYearOfPassing', formData.undergraduateYearOfPassing);
            formDataToSend.append('higherGraduationCourse', formData.higherGraduationCourse);
            formDataToSend.append('higherGraduationUniversity', formData.higherGraduationUniversity);
            formDataToSend.append('higherGraduationPercentage', formData.higherGraduationPercentage);
            formDataToSend.append('higherGraduationYearOfPassing', formData.higherGraduationYearOfPassing);
            formDataToSend.append('workExperience', formData.workExperience);
            formDataToSend.append('technicalSkills', formData.technicalSkills);
            formDataToSend.append('certifications', formData.certifications);
            formDataToSend.append('languagesKnown', formData.languagesKnown);
            formDataToSend.append('hobbiesInterests', formData.hobbiesInterests);
            formDataToSend.append('jobId', formData.jobId);
            formDataToSend.append('jobEmail', formData.jobEmail);
            if (formData.attachment) {
                formDataToSend.append('attachment', formData.attachment);
            }

            // Send the form data to the backend
            const response = await axios.post('http://localhost:5000/api/jobs/apply', formDataToSend, {
                headers: {
                    'Content-Type': 'multipart/form-data',
                },
            });

            // Log the response (for debugging)
            console.log('Application submitted successfully:', response.data);

            // Close the modal after successful submission
            handleCloseModal();
        } catch (error) {
            console.error('Error submitting application:', error);
        }
    };

    // Display loading spinner while fetching jobs
    if (loading) {
        return (
            <Container sx={{ textAlign: 'center', mt: 5 }}>
                <CircularProgress />
                <Typography variant="h6" mt={2}>Loading...</Typography>
            </Container>
        );
    }

    // Display error message if fetching jobs fails
    if (error) {
        return (
            <Container sx={{ textAlign: 'center', mt: 5 }}>
                <Typography color="error" variant="h6">{error}</Typography>
                <Button variant="contained" color="primary" onClick={fetchJobs} sx={{ mt: 2 }}>Retry</Button>
            </Container>
        );
    }

    return (
        <Container sx={{ mt: 5 }}>
            <Typography variant="h4" gutterBottom>Job Listings</Typography>
            <Grid container spacing={3}>
                {jobs.map((job) => (
                    <Grid item xs={12} sm={6} md={4} key={job._id}>
                        <Card sx={{ p: 2 }}>
                            <CardContent>
                                <Typography variant="h6">{job.roles}</Typography>
                                <Typography><strong>Full Name:</strong> {job.fullName}</Typography>
                                <Typography><strong>Email:</strong> {job.email}</Typography>
                                <Typography><strong>Phone:</strong> {job.phone}</Typography>
                                <Typography><strong>LinkedIn:</strong> <Link href={job.linkedIn} target="_blank" rel="noopener">{job.linkedIn}</Link></Typography>
                                <Typography><strong>Company Name:</strong> {job.companyName}</Typography>
                                <Typography><strong>Company Website:</strong> <Link href={job.companyWebsite} target="_blank" rel="noopener">{job.companyWebsite}</Link></Typography>
                                <Typography><strong>Industry Type:</strong> {job.industryType}</Typography>
                                <Typography><strong>Company Size:</strong> {job.companySize}</Typography>
                                <Typography><strong>Company Location:</strong> {job.companyLocation}</Typography>
                                <Typography><strong>Employment Types:</strong> {job.employmentTypes.join(', ')}</Typography>
                                <Typography><strong>Hiring Time:</strong> {job.hiringTime}</Typography>
                                <Typography><strong>Experience:</strong> {job.experience}</Typography>
                                <Typography><strong>Platforms:</strong> {job.platforms}</Typography>
                                <Typography><strong>Additional Info:</strong> {job.additionalInfo}</Typography>
                                <Button variant="contained" color="primary" sx={{ mt: 2 }} onClick={() => handleApplyClick(job)}>Apply</Button>
                            </CardContent>
                        </Card>
                    </Grid>
                ))}
            </Grid>

            {/* Modal for job application form */}
            <Modal
                open={isModalOpen}
                onClose={handleCloseModal}
                aria-labelledby="apply-modal-title"
                aria-describedby="apply-modal-description"
            >
                <Box className={classes.modalBox}>
                    <Typography variant="h6" id="apply-modal-title" gutterBottom>
                        Apply for {selectedJob && selectedJob.roles}
                    </Typography>

                    {/* Display the job poster's email in a read-only field */}
                    <TextField
                        label="Job Poster's Email"
                        fullWidth
                        margin="normal"
                        value={selectedJob ? selectedJob.email : ''}
                        InputProps={{
                            readOnly: true,
                        }}
                    />

                    {/* Application form fields */}
                    <TextField
                        label="Full Name"
                        name="fullName"
                        fullWidth
                        margin="normal"
                        value={formData.fullName}
                        onChange={handleInputChange}
                    />
                    <TextField
                        label="Date of Birth"
                        name="dateOfBirth"
                        fullWidth
                        margin="normal"
                        value={formData.dateOfBirth}
                        onChange={handleInputChange}
                    />
                    <TextField
                        label="Age"
                        name="age"
                        fullWidth
                        margin="normal"
                        value={formData.age}
                        onChange={handleInputChange}
                    />
                    <TextField
                        label="Gender"
                        name="gender"
                        fullWidth
                        margin="normal"
                        value={formData.gender}
                        onChange={handleInputChange}
                    />
                    <TextField
                        label="Father's Name"
                        name="fatherName"
                        fullWidth
                        margin="normal"
                        value={formData.fatherName}
                        onChange={handleInputChange}
                    />
                    <TextField
                        label="Mother's Name"
                        name="motherName"
                        fullWidth
                        margin="normal"
                        value={formData.motherName}
                        onChange={handleInputChange}
                    />
                    <TextField
                        label="Contact Number"
                        name="contactNumber"
                        fullWidth
                        margin="normal"
                        value={formData.contactNumber}
                        onChange={handleInputChange}
                    />
                    <TextField
                        label="Alternate Contact Number"
                        name="alternateContactNumber"
                        fullWidth
                        margin="normal"
                        value={formData.alternateContactNumber}
                        onChange={handleInputChange}
                    />
                    <TextField
                        label="Email ID"
                        name="email"
                        fullWidth
                        margin="normal"
                        value={formData.email}
                        onChange={handleInputChange}
                    />
                    <TextField
                        label="Address"
                        name="address"
                        fullWidth
                        margin="normal"
                        value={formData.address}
                        onChange={handleInputChange}
                    />
                    <TextField
                        label="City"
                        name="city"
                        fullWidth
                        margin="normal"
                        value={formData.city}
                        onChange={handleInputChange}
                    />
                    <TextField
                        label="State"
                        name="state"
                        fullWidth
                        margin="normal"
                        value={formData.state}
                        onChange={handleInputChange}
                    />
                    <TextField
                        label="Pincode"
                        name="pincode"
                        fullWidth
                        margin="normal"
                        value={formData.pincode}
                        onChange={handleInputChange}
                    />
                    <TextField
                        label="Nationality"
                        name="nationality"
                        fullWidth
                        margin="normal"
                        value={formData.nationality}
                        onChange={handleInputChange}
                    />
                    <TextField
                        label="10th Qualification School Name"
                        name="tenthSchoolName"
                        fullWidth
                        margin="normal"
                        value={formData.tenthSchoolName}
                        onChange={handleInputChange}
                    />
                    <TextField
                        label="10th Qualification Board"
                        name="tenthBoard"
                        fullWidth
                        margin="normal"
                        value={formData.tenthBoard}
                        onChange={handleInputChange}
                    />
                    <TextField
                        label="10th Qualification Percentage/CGPA"
                        name="tenthPercentage"
                        fullWidth
                        margin="normal"
                        value={formData.tenthPercentage}
                        onChange={handleInputChange}
                    />
                    <TextField
                        label="10th Qualification Year of Passing"
                        name="tenthYearOfPassing"
                        fullWidth
                        margin="normal"
                        value={formData.tenthYearOfPassing}
                        onChange={handleInputChange}
                    />
                    <TextField
                        label="12th Qualification College Name"
                        name="twelfthCollegeName"
                        fullWidth
                        margin="normal"
                        value={formData.twelfthCollegeName}
                        onChange={handleInputChange}
                    />
                    <TextField
                        label="12th Qualification Board"
                        name="twelfthBoard"
                        fullWidth
                        margin="normal"
                        value={formData.twelfthBoard}
                        onChange={handleInputChange}
                    />
                    <TextField
                        label="12th Qualification Percentage/CGPA"
                        name="twelfthPercentage"
                        fullWidth
                        margin="normal"
                        value={formData.twelfthPercentage}
                        onChange={handleInputChange}
                    />
                    <TextField
                        label="12th Qualification Year of Passing"
                        name="twelfthYearOfPassing"
                        fullWidth
                        margin="normal"
                        value={formData.twelfthYearOfPassing}
                        onChange={handleInputChange}
                    />
                    <TextField
                        label="Undergraduate Qualification Course"
                        name="undergraduateCourse"
                        fullWidth
                        margin="normal"
                        value={formData.undergraduateCourse}
                        onChange={handleInputChange}
                    />
                    <TextField
                        label="Undergraduate Qualification University"
                        name="undergraduateUniversity"
                        fullWidth
                        margin="normal"
                        value={formData.undergraduateUniversity}
                        onChange={handleInputChange}
                    />
                    <TextField
                        label="Undergraduate Qualification Percentage/CGPA"
                        name="undergraduatePercentage"
                        fullWidth
                        margin="normal"
                        value={formData.undergraduatePercentage}
                        onChange={handleInputChange}
                    />
                    <TextField
                        label="Undergraduate Qualification Year of Passing"
                        name="undergraduateYearOfPassing"
                        fullWidth
                        margin="normal"
                        value={formData.undergraduateYearOfPassing}
                        onChange={handleInputChange}
                    />
                    <TextField
                        label="Higher Graduation Qualification Course"
                        name="higherGraduationCourse"
                        fullWidth
                        margin="normal"
                        value={formData.higherGraduationCourse}
                        onChange={handleInputChange}
                    />
                    <TextField
                        label="Higher Graduation Qualification University"
                        name="higherGraduationUniversity"
                        fullWidth
                        margin="normal"
                        value={formData.higherGraduationUniversity}
                        onChange={handleInputChange}
                    />
                    <TextField
                        label="Higher Graduation Qualification Percentage/CGPA"
                        name="higherGraduationPercentage"
                        fullWidth
                        margin="normal"
                        value={formData.higherGraduationPercentage}
                        onChange={handleInputChange}
                    />
                    <TextField
                        label="Higher Graduation Qualification Year of Passing"
                        name="higherGraduationYearOfPassing"
                        fullWidth
                        margin="normal"
                        value={formData.higherGraduationYearOfPassing}
                        onChange={handleInputChange}
                    />
                    <TextField
                        label="Work Experience"
                        name="workExperience"
                        fullWidth
                        margin="normal"
                        value={formData.workExperience}
                        onChange={handleInputChange}
                    />
                    <TextField
                        label="Technical Skills"
                        name="technicalSkills"
                        fullWidth
                        margin="normal"
                        value={formData.technicalSkills}
                        onChange={handleInputChange}
                    />
                    <TextField
                        label="Certifications"
                        name="certifications"
                        fullWidth
                        margin="normal"
                        value={formData.certifications}
                        onChange={handleInputChange}
                    />
                    <TextField
                        label="Languages Known"
                        name="languagesKnown"
                        fullWidth
                        margin="normal"
                        value={formData.languagesKnown}
                        onChange={handleInputChange}
                    />
                    <TextField
                        label="Hobbies/Interests"
                        name="hobbiesInterests"
                        fullWidth
                        margin="normal"
                        value={formData.hobbiesInterests}
                        onChange={handleInputChange}
                    />

                    {/* File input for PDF attachment */}
                    <TextField
                        type="file"
                        fullWidth
                        margin="normal"
                        onChange={handleFileChange}
                        inputProps={{ accept: '.pdf' }} // Accept only PDF files
                    />

                    {/* Submit button */}
                    <Button
                        variant="contained"
                        color="primary"
                        fullWidth
                        margin="normal"
                        onClick={handleSubmit}
                    >
                        Submit
                    </Button>
                </Box>
            </Modal>
        </Container>
    );
};

export default Request;