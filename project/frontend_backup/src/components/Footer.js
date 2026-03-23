import React from "react";
import { Box, Container, Grid, Typography, Link, Divider } from "@mui/material";
import { Facebook, Twitter, LinkedIn, Instagram } from "@mui/icons-material";

const Footer = () => {
  return (
    <Box sx={{ backgroundColor: "#0d47a1", color: "#ffffff", py: 4, mt: 4 }}>
      <Container maxWidth="lg">
        <Grid container spacing={4}>
          {/* Company Info */}
          <Grid item xs={12} md={4}>
            <Typography variant="h6" fontWeight="bold">
              Recruitment System
            </Typography>
            <Typography variant="body2" sx={{ mt: 1, opacity: 0.8 }}>
              Connecting top talent with top employers seamlessly.
            </Typography>
          </Grid>

          {/* Quick Links */}
          <Grid item xs={12} md={4}>
            <Typography variant="h6" fontWeight="bold">
              Quick Links
            </Typography>
            <Box sx={{ display: "flex", flexDirection: "column", mt: 1 }}>
              <Link href="/" color="inherit" underline="none" sx={{ opacity: 0.8, "&:hover": { opacity: 1 } }}>
                Home
              </Link>
              <Link href="/my-account" color="inherit" underline="none" sx={{ opacity: 0.8, "&:hover": { opacity: 1 } }}>
                My Account
              </Link>
            </Box>
          </Grid>

          {/* Social Media Links */}
          <Grid item xs={12} md={4}>
            <Typography variant="h6" fontWeight="bold">
              Follow Us
            </Typography>
            <Box sx={{ display: "flex", gap: 2, mt: 1 }}>
              <Link href="https://www.facebook.com/share/14yfX7PEQu/" color="inherit" target="_blank" rel="noopener">
                <Facebook />
              </Link>
              <Link href="https://x.com/Sailash1605?t=0km4thq6DKobEI34JBH49g&s=08" color="inherit" target="_blank" rel="noopener">
                <Twitter />
              </Link>
              <Link href="https://www.linkedin.com/in/sailash-gaddam-33a793275?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app" color="inherit" target="_blank" rel="noopener">
                <LinkedIn />
              </Link>
              <Link href="https://www.instagram.com/g.sailash?utm_source=qr&igsh=MWg5a3hpbDVuNm4zZg==" color="inherit" target="_blank" rel="noopener">
                <Instagram />
              </Link>
            </Box>
          </Grid>
        </Grid>

        <Divider sx={{ my: 3, borderColor: "rgba(255,255,255,0.3)" }} />

        <Typography variant="body2" align="center" sx={{ opacity: 0.8 }}>
          © {new Date().getFullYear()} Recruitment System. All rights reserved.
        </Typography>
      </Container>
    </Box>
  );
};

export default Footer;
