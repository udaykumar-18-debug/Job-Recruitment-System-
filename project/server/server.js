const express = require('express');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');
const dotenv = require('dotenv');
const cors = require('cors');
const axios = require('axios');
const nodemailer = require('nodemailer');
const rateLimit = require('express-rate-limit');
const bcrypt = require('bcrypt'); 
const { body, validationResult } = require('express-validator'); 
const multer = require('multer'); 

dotenv.config();

// Validate required environment variables
const requiredEnvVars = ['MONGO_URI', 'EMAIL_USER', 'EMAIL_PASS', 'FRONTEND_URL'];
for (const envVar of requiredEnvVars) {
    if (!process.env[envVar]) {
        console.error(`Missing required environment variable: ${envVar}`);
        process.exit(1);
    }
}

const app = express();
const port = process.env.PORT || 5000;

// Middleware
app.use(bodyParser.json());
app.use(cors({
    origin: process.env.FRONTEND_URL || 'http://localhost:3000',
    optionsSuccessStatus: 200
}));

// Rate limiting for sensitive endpoints
const limiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 100 // Limit each IP to 100 requests per windowMs
});
app.use('/api/users/login', limiter);
app.use('/api/users/forgot-password', limiter);

// Configure the email transporter
const transporter = nodemailer.createTransport({
    service: 'Gmail',
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
    }
});


// MongoDB Connection
mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log('MongoDB connected...'))
    .catch(err => console.error('MongoDB connection error:', err));

    // User Schema and Model
const userSchema = new mongoose.Schema({
    FirstName: String,
    MiddleName: String,
    LastName: String,
    Role: String,
    Gender: String,
    Nationality: String,
    State: String,
    Pincode: String,
    email: { type: String, unique: true, lowercase: true }, // Convert to lowercase
    Password: String
});

const User = mongoose.model('User', userSchema);



// Routes



// Job Schema and Model
const jobSchema = new mongoose.Schema({
    email: { type: String, required: true }, // Use lowercase email
    fullName: String,
    phone: String,
    linkedIn: String,
    companyName: String,
    companyWebsite: String,
    industryType: String,
    companySize: String,
    companyLocation: String,
    roles: String,
    employmentTypes: [String],
    hiringTime: String,
    experience: String,
    platforms: String,
    additionalInfo: String,
});

const Job = mongoose.model('Job', jobSchema);


// Application Schema and Model
const applicationSchema = new mongoose.Schema({
    jobId: { type: mongoose.Schema.Types.ObjectId, ref: 'Job', required: true },
    fullName: { type: String, required: true },
    email: { type: String, required: true },
    contactNumber: { type: String, required: true },
    dateOfBirth: { type: String },
    gender: { type: String },
    address: { type: String },
    city: { type: String },
    state: { type: String },
    pincode: { type: String },
    nationality: { type: String },
    tenthSchoolName: { type: String },
    tenthBoard: { type: String },
    tenthPercentage: { type: String },
    tenthYearOfPassing: { type: String },
    twelfthCollegeName: { type: String },
    twelfthBoard: { type: String },
    twelfthPercentage: { type: String },
    twelfthYearOfPassing: { type: String },
    undergraduateCourse: { type: String },
    undergraduateUniversity: { type: String },
    undergraduatePercentage: { type: String },
    undergraduateYearOfPassing: { type: String },
    higherGraduationCourse: { type: String },
    higherGraduationUniversity: { type: String },
    higherGraduationPercentage: { type: String },
    higherGraduationYearOfPassing: { type: String },
    workExperience: { type: String },
    technicalSkills: { type: String },
    certifications: { type: String },
    languagesKnown: { type: String },
    hobbiesInterests: { type: String },
    attachment: { type: String, required: true }, // Store the file path
    createdAt: { type: Date, default: Date.now } // Timestamp
});

const Application = mongoose.model('Application', applicationSchema);

// File upload configuration
const upload = multer({ dest: 'uploads/' });


/**
 * @route GET /api/jobs
 * @desc Fetch all jobs
 */
app.get('/api/jobs', async (req, res) => {
    try {
        const jobs = await Job.find({});
        res.status(200).send(jobs);
    } catch (error) {
        console.error('Error fetching jobs:', error);
        res.status(500).send({ error: 'Failed to fetch jobs', details: error.message });
    }
});



/**
 * @route GET /api/users/jobs
 * @desc Fetch jobs for a specific user
 */
app.get('/api/users/job', async (req, res) => {
    try {
        const email = req.query.email;

        // Fetch jobs for the specific user
        const jobs = await Job.find({ email });
        res.status(200).send(jobs);
    } catch (error) {
        console.error('Error fetching jobs:', error);
        res.status(500).send({ error: 'Failed to fetch jobs', details: error.message });
    }
});

/**
 * @route POST /api/users/jobs
 * @desc Create a new job post for a specific user
 */
app.post('/api/users/jobs', async (req, res) => {
    try {
        const { email, ...jobData } = req.body;

        // Create a new job
        const job = new Job({ email, ...jobData });
        await job.save();

        res.status(201).send(job);
    } catch (error) {
        console.error('Error posting job:', error);
        res.status(500).send({ error: 'Failed to post job', details: error.message });
    }
});

/**
 * @route DELETE /api/users/jobs/:jobId
 * @desc Delete a job posted by a specific user
 */
app.delete('/api/users/jobs/:jobId', async (req, res) => {
    try {
        const jobId = req.params.jobId;
        const email = req.query.email;

        // Check if the job exists and belongs to the user
        const job = await Job.findOne({ _id: jobId, email });
        if (!job) {
            return res.status(404).send({ error: "Job not found or unauthorized" });
        }

        // Delete the job
        await Job.findByIdAndDelete(jobId);
        res.status(200).send({ message: "Job deleted successfully" });
    } catch (error) {
        console.error('Error deleting job:', error);
        res.status(500).send({ error: 'Failed to delete job', details: error.message });
    }
});

/**
 * @route POST /api/jobs/apply
 * @desc Handle job application submissions
 */
app.post('/api/jobs/apply', upload.single('attachment'), [
    body('fullName').notEmpty().withMessage('Full name is required'),
    body('email').isEmail().withMessage('Invalid email address'),
    body('jobEmail').isEmail().withMessage('Invalid job poster email address'),
    body('contactNumber').notEmpty().withMessage('Contact number is required')
], async (req, res) => {
    try {
        // Validate the request body
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).send({ errors: errors.array() });
        }

        const { jobEmail, jobId, ...applicationData } = req.body;

        // Prepare the email content
        const mailOptions = {
            from: process.env.EMAIL_USER,
            to: jobEmail,
            subject: 'New Job Application',
            text: `You have received a new job application from ${applicationData.fullName}.`,
            html: `
                <h2>New Job Application</h2>
                <p><strong>Name:</strong> ${applicationData.fullName}</p>
                <p><strong>Email:</strong> ${applicationData.email}</p>
                <p><strong>Contact Number:</strong> ${applicationData.contactNumber}</p>
                <p><strong>Message:</strong> ${applicationData.message || 'No additional message provided.'}</p>
            `,
            attachments: [
                {
                    filename: req.file.originalname,
                    path: req.file.path
                }
            ]
        };

        // Send the email
        await transporter.sendMail(mailOptions);

        // Save the application to the database after the email is sent successfully
        const application = new Application({
            jobId,
            ...applicationData,
            attachment: req.file.path // Save the file path in the database
        });
        await application.save();

        // Respond to the client
        res.status(200).send({ message: 'Application submitted successfully!' });
    } catch (error) {
        console.error('Error submitting application:', error);
        res.status(500).send({ error: 'Failed to submit application', details: error.message });
    }
});

/**
* @route POST /send-email
* @desc Send an email
*/
app.post('/send-email', [
   body('jobEmail').isEmail().withMessage('Invalid email address'),
   body('message').notEmpty().withMessage('Message is required')
], async (req, res) => {
   try {
       const errors = validationResult(req);
       if (!errors.isEmpty()) {
           return res.status(400).send({ errors: errors.array() });
       }

       const { jobEmail, subject, message } = req.body;

       // HTML email content
       const htmlContent = `
           <div style="font-family: Arial, sans-serif; font-size: 16px; color: #333;">
               <h2>New Job Inquiry</h2>
               <p>${message}</p>
               <p>Best regards,</p>
               <p>Jairisys</p>
               <p><a href="https://jairisys.com">Visit our website</a></p>
           </div>
       `;

       // Email options
       const mailOptions = {
           from: process.env.EMAIL_USER, // Sender's email
           to: jobEmail, // Recipient's email
           subject: subject || "New Job Inquiry", // Default subject
           text: message, // Plain text body (fallback for non-HTML email clients)
           html: htmlContent // HTML email body
       };

       // Send email
       await transporter.sendMail(mailOptions);

       res.status(200).send({ message: `Email sent successfully to ${jobEmail}` });
   } catch (error) {
       console.error("Error sending email:", error);
       res.status(500).send({ error: "Failed to send email", details: error.message });
   }
});


/**
 * @route GET /api/users/applications
 * @desc Fetch all applications submitted by a specific user
 */
app.get('/api/users/applications', async (req, res) => {
    try {
        const userEmail = req.query.email; // Get the user's email from query params

        // Fetch all applications submitted by the user
        const applications = await Application.find({ email: userEmail });

        // Fetch job details for each application
        const applicationsWithJobDetails = await Promise.all(
            applications.map(async (application) => {
                const job = await Job.findById(application.jobId);
                return {
                    ...application._doc, // Application details
                    jobDetails: job // Job details
                };
            })
        );

        res.status(200).send(applicationsWithJobDetails);
    } catch (error) {
        console.error('Error fetching applications:', error);
        res.status(500).send({ error: 'Failed to fetch applications', details: error.message });
    }
});

/**
 * @route DELETE /api/users/applications/:id
 * @desc Delete an application by ID
 */
app.delete('/api/users/applications/:id', async (req, res) => {
    try {
        const applicationId = req.params.id;

        // Delete the application
        await Application.findByIdAndDelete(applicationId);

        res.status(200).send({ message: 'Application deleted successfully' });
    } catch (error) {
        console.error('Error deleting application:', error);
        res.status(500).send({ error: 'Failed to delete application', details: error.message });
    }
});


/**
 * @route GET /api/recruiters/applications
 * @desc Fetch applications for jobs posted by the recruiter
 */
app.get('/api/recruiters/applications', async (req, res) => {
    try {
        const recruiterEmail = req.query.email; // Get the recruiter's email from query params

        // Fetch jobs posted by the recruiter
        const jobs = await Job.find({ email: recruiterEmail });

        // Fetch applications for each job
        const applications = await Promise.all(
            jobs.map(async (job) => {
                const jobApplications = await Application.find({ jobId: job._id });
                return {
                    job: job, // Job details
                    applications: jobApplications // Applications for the job
                };
            })
        );

        res.status(200).send(applications);
    } catch (error) {
        console.error('Error fetching applications:', error);
        res.status(500).send({ error: 'Failed to fetch applications', details: error.message });
    }
});

// Centralized error handling middleware
app.use((err, req, res, next) => {
    console.error(err.stack); 
    res.status(500).send({ error: 'Something went wrong!' });
});



// Start the server
app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});