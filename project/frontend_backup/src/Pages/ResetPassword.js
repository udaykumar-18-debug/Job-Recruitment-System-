import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { TextField, Button, Typography, Container, Card, CardContent, Box, Alert } from '@mui/material';

const ResetPassword = () => {
    const [newPassword, setNewPassword] = useState('');
    const [message, setMessage] = useState('');
    const [isButtonDisabled, setIsButtonDisabled] = useState(false);
    const location = useLocation();
    const navigate = useNavigate();
    const token = new URLSearchParams(location.search).get('token');

    const handleResetPassword = async () => {
        setIsButtonDisabled(true);

        // Client-side validation
        if (!newPassword || newPassword.length < 8) {
            setMessage("Password must be at least 8 characters long.");
            setIsButtonDisabled(false);
            return;
        }

        try {
            const response = await axios.post('https://backendloginv1-production.up.railway.app/api/users/reset-password', {
                token,
                newPassword
            });
            setMessage('Password updated successfully');
            navigate("/login"); // Redirect to login page
        } catch (error) {
            setMessage(error.response?.data?.error || 'Failed to reset password');
            setIsButtonDisabled(false);
        }
    };

    return (
        <Container maxWidth="sm">
            <Box display="flex" justifyContent="center" alignItems="center" minHeight="100vh">
                <Card>
                    <CardContent>
                        <Typography variant="h4" gutterBottom>
                            Reset Password
                        </Typography>
                        <TextField
                            type="password"
                            label="New Password"
                            variant="outlined"
                            fullWidth
                            margin="normal"
                            value={newPassword}
                            onChange={(e) => setNewPassword(e.target.value)}
                        />
                        <Button
                            variant="contained"
                            color="primary"
                            fullWidth
                            onClick={handleResetPassword}
                            disabled={isButtonDisabled}
                        >
                            Reset Password
                        </Button>
                        {message && (
                            <Alert severity={message.includes("success") ? "success" : "error"} sx={{ mt: 2 }}>
                                {message}
                            </Alert>
                        )}
                    </CardContent>
                </Card>
            </Box>
        </Container>
    );
};

export default ResetPassword;