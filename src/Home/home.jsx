import React from "react";
import { Link } from "react-router-dom";
import {
  Box,
  Button,
  Typography,
  Paper,
  Stack,
  Container,
} from "@mui/material";
import StorageIcon from "@mui/icons-material/Storage";
import SecurityIcon from "@mui/icons-material/Security";
import CloudDoneIcon from "@mui/icons-material/CloudDone";
import SpeedIcon from "@mui/icons-material/Speed";
import DevicesIcon from "@mui/icons-material/Devices";

const Home = () => {

  const features = [
    {
      icon: <SecurityIcon sx={styles.featureIcon} />,
      title: "Secure Authentication",
      description: "Enterprise-grade Firebase authentication with multi-factor support",
    },
    {
      icon: <CloudDoneIcon sx={styles.featureIcon} />,
      title: "Real-time Sync",
      description: "Instant data synchronization across all connected devices",
    },
    {
      icon: <StorageIcon sx={styles.featureIcon} />,
      title: "Distributed Storage",
      description: "Scalable data management with automatic sharding",
    },
    {
      icon: <SpeedIcon sx={styles.featureIcon} />,
      title: "High Performance",
      description: "Optimized queries with sub-millisecond latency",
    },
    {
      icon: <DevicesIcon sx={styles.featureIcon} />,
      title: "Cross-platform",
      description: "Seamless experience on web, mobile, and desktop",
    },
  ];

  return (
    <Box sx={styles.container}>
      <Container maxWidth="lg" sx={styles.innerContainer}>
        {/* Hero Section */}
        <Paper elevation={0} sx={styles.heroCard}>
          <Box sx={styles.iconContainer}>
            <Box sx={styles.logoWrapper}>
              <StorageIcon sx={styles.mainIcon} />
            </Box>
          </Box>

          <Typography variant="h1" sx={styles.heading}>
            Distributed Database
            <Typography component="span" sx={styles.headingAccent}>
              System
            </Typography>
          </Typography>

          <Typography variant="body1" sx={styles.subtitle}>
            Secure, scalable, and real-time database management solution
            powered by Firebase enterprise infrastructure
          </Typography>

          {/* CTA Buttons */}
          <Stack
            direction={{ xs: "column", sm: "row" }}
            spacing={2}
            sx={styles.buttonContainer}
          >
            <Link to="/sign-up" style={{ textDecoration: "none" }}>
              <Button
                variant="contained"
                size="large"
                sx={styles.primaryBtn}
                fullWidth
              >
                Get Started
              </Button>
            </Link>
            <Link to="/sign-in" style={{ textDecoration: "none" }}>
              <Button
                variant="outlined"
                size="large"
                sx={styles.secondaryBtn}
                fullWidth
              >
                Sign In
              </Button>
            </Link>
          </Stack>
        </Paper>

        {/* Features Grid */}
        <Box sx={styles.featuresSection}>
          <Typography variant="h2" sx={styles.sectionTitle}>
            Why Choose Our Platform
          </Typography>
          <Typography variant="body1" sx={styles.sectionSubtitle}>
            Enterprise features designed for modern applications
          </Typography>

          <Box sx={styles.featuresGrid}>
            {features.map((feature, index) => (
              <Paper
                key={index}
                elevation={0}
                sx={styles.featureCard}
              >
                <Box sx={styles.featureIconWrapper}>
                  {feature.icon}
                </Box>
                <Typography variant="h6" sx={styles.featureTitle}>
                  {feature.title}
                </Typography>
                <Typography variant="body2" sx={styles.featureDescription}>
                  {feature.description}
                </Typography>
              </Paper>
            ))}
          </Box>
        </Box>

        {/* Trust Badge */}
        <Box sx={styles.trustSection}>
          <Typography variant="body2" sx={styles.trustText}>
            Trusted by developers worldwide • SOC2 Type II Certified • 99.99% Uptime SLA
          </Typography>
        </Box>
      </Container>
    </Box>
  );
};

const styles = {
  container: {
    minHeight: "100vh",
    width: "100%",
    backgroundColor: "#ffffff",
    py: { xs: 4, sm: 6, md: 8 },
  },
  innerContainer: {
    px: { xs: 2, sm: 3, md: 4 },
  },
  heroCard: {
    width: "100%",
    maxWidth: "800px",
    mx: "auto",
    textAlign: "center",
    backgroundColor: "transparent",
    boxShadow: "none",
    mb: { xs: 6, sm: 8, md: 10 },
  },
  iconContainer: {
    display: "flex",
    justifyContent: "center",
    mb: { xs: 3, sm: 4 },
  },
  logoWrapper: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    width: { xs: 80, sm: 100 },
    height: { xs: 80, sm: 100 },
    borderRadius: "24px",
    background: "linear-gradient(135deg, #E8F0FE 0%, #D4E4FC 100%)",
    boxShadow: "0 8px 20px rgba(25, 118, 210, 0.12)",
  },
  mainIcon: {
    fontSize: { xs: 44, sm: 56 },
    color: "#1976d2",
  },
  heading: {
    fontWeight: 700,
    fontSize: { xs: "2.2rem", sm: "3rem", md: "3.8rem" },
    lineHeight: 1.2,
    color: "#111827",
    letterSpacing: "-0.02em",
    mb: 1,
  },
  headingAccent: {
    color: "#1976d2",
    display: "inline-block",
    ml: 1,
  },
  subtitle: {
    mt: { xs: 2, sm: 3 },
    color: "#6B7280",
    fontSize: { xs: "1rem", sm: "1.125rem" },
    maxWidth: "600px",
    mx: "auto",
    lineHeight: 1.5,
  },
  buttonContainer: {
    mt: { xs: 4, sm: 5 },
    justifyContent: "center",
  },
  primaryBtn: {
    px: { xs: 3, sm: 4 },
    py: { xs: 1.2, sm: 1.4 },
    borderRadius: "14px",
    textTransform: "none",
    fontSize: "1rem",
    fontWeight: 600,
    backgroundColor: "#1976d2",
    boxShadow: "0 4px 14px rgba(25, 118, 210, 0.25)",
    "&:hover": {
      backgroundColor: "#1565c0",
      boxShadow: "0 6px 20px rgba(25, 118, 210, 0.35)",
    },
    width: { xs: "100%", sm: "200px" },
  },
  secondaryBtn: {
    px: { xs: 3, sm: 4 },
    py: { xs: 1.2, sm: 1.4 },
    borderRadius: "14px",
    textTransform: "none",
    fontSize: "1rem",
    fontWeight: 600,
    borderColor: "#D1D5DB",
    color: "#374151",
    "&:hover": {
      borderColor: "#1976d2",
      backgroundColor: "rgba(25, 118, 210, 0.04)",
    },
    width: { xs: "100%", sm: "200px" },
  },
  featuresSection: {
    mt: { xs: 6, sm: 8, md: 10 },
    mb: { xs: 5, sm: 6 },
  },
  sectionTitle: {
    fontSize: { xs: "1.75rem", sm: "2.25rem" },
    fontWeight: 700,
    textAlign: "center",
    color: "#111827",
    mb: 1,
  },
  sectionSubtitle: {
    fontSize: { xs: "0.95rem", sm: "1rem" },
    color: "#6B7280",
    textAlign: "center",
    mb: { xs: 4, sm: 5 },
  },
  featuresGrid: {
    display: "grid",
    gridTemplateColumns: {
      xs: "1fr",
      sm: "repeat(2, 1fr)",
      md: "repeat(3, 1fr)",
    },
    gap: { xs: 3, sm: 3, md: 4 },
  },
  featureCard: {
    p: { xs: 3, sm: 3.5 },
    borderRadius: "20px",
    backgroundColor: "#F9FAFB",
    transition: "transform 0.2s ease-in-out, box-shadow 0.2s ease-in-out",
    "&:hover": {
      transform: "translateY(-4px)",
      boxShadow: "0 12px 24px rgba(0, 0, 0, 0.05)",
    },
  },
  featureIconWrapper: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    width: 48,
    height: 48,
    borderRadius: "14px",
    backgroundColor: "#E8F0FE",
    mb: 2,
  },
  featureIcon: {
    fontSize: 28,
    color: "#1976d2",
  },
  featureTitle: {
    fontWeight: 600,
    fontSize: "1.1rem",
    color: "#111827",
    mb: 1,
  },
  featureDescription: {
    color: "#6B7280",
    lineHeight: 1.5,
    fontSize: "0.875rem",
  },
  trustSection: {
    textAlign: "center",
    pt: { xs: 4, sm: 5 },
    borderTop: "1px solid #E5E7EB",
  },
  trustText: {
    color: "#9CA3AF",
    fontSize: "0.75rem",
    letterSpacing: "0.02em",
  },
};

export default Home;