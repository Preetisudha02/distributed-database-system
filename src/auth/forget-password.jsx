import React, { useState } from "react";

import { sendPasswordResetEmail } from "firebase/auth";

import { auth } from "../lib/firebase";

import { Link } from "react-router-dom";

// MUI
import {
  Box,
  Paper,
  Typography,
  TextField,
  Button,
  Stack,
} from "@mui/material";

// MUI Icons
import LockResetIcon from "@mui/icons-material/LockReset";
import EmailIcon from "@mui/icons-material/Email";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import StorageIcon from "@mui/icons-material/Storage";

const ForgetPassword = () => {
  const [email, setEmail] =
    useState("");

  // Reset Password
  const handleResetPassword =
    async (e) => {
      e.preventDefault();

      try {
        await sendPasswordResetEmail(
          auth,
          email
        );

        alert(
          "Password Reset Email Sent Successfully"
        );

        setEmail("");
      } catch (error) {
        alert(error.message);
      }
    };

  return (
    <Box sx={styles.container}>
      <Paper elevation={3} sx={styles.card}>
        {/* Logo */}
        <Box sx={styles.logoBox}>
          <StorageIcon sx={styles.logo} />
        </Box>

        {/* Heading */}
        <Typography
          variant="h4"
          sx={styles.heading}
        >
          Forget Password
        </Typography>

        <Typography sx={styles.subHeading}>
          Reset your account password
        </Typography>

        {/* Form */}
        <Box
          component="form"
          onSubmit={handleResetPassword}
          sx={styles.form}
        >
          {/* Email */}
          <Box sx={styles.inputBox}>
            <EmailIcon sx={styles.icon} />

            <TextField
              fullWidth
              type="email"
              label="Enter Your Email"
              variant="outlined"
              value={email}
              onChange={(e) =>
                setEmail(
                  e.target.value
                )
              }
            />
          </Box>

          {/* Reset Button */}
          <Button
            type="submit"
            variant="contained"
            startIcon={
              <LockResetIcon />
            }
            sx={styles.resetBtn}
          >
            Send Reset Link
          </Button>

          {/* Back Link */}
          <Stack
            direction="row"
            justifyContent="center"
            alignItems="center"
            spacing={1}
            sx={styles.backContainer}
          >
            <ArrowBackIcon
              sx={styles.backIcon}
            />

            <Link
              to="/sign-in"
              style={styles.link}
            >
              Back To Sign In
            </Link>
          </Stack>
        </Box>
      </Paper>
    </Box>
  );
};

const styles = {
  container: {
    minHeight: "100vh",
    backgroundColor: "#ffffff",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    padding: {
      xs: "20px",
      sm: "40px",
    },
  },

  card: {
    width: "100%",
    maxWidth: "450px",
    padding: {
      xs: "30px 20px",
      sm: "45px 35px",
    },
    borderRadius: "20px",
    backgroundColor: "#fff",
  },

  logoBox: {
    display: "flex",
    justifyContent: "center",
    marginBottom: "15px",
  },

  logo: {
    fontSize: {
      xs: 55,
      sm: 70,
    },
    color: "#1976d2",
  },

  heading: {
    textAlign: "center",
    fontWeight: 700,
    color: "#111",
  },

  subHeading: {
    textAlign: "center",
    color: "#666",
    marginTop: "8px",
    marginBottom: "30px",
  },

  form: {
    display: "flex",
    flexDirection: "column",
    gap: "25px",
  },

  inputBox: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
  },

  icon: {
    color: "#1976d2",
    fontSize: "28px",
  },

  resetBtn: {
    padding: "12px",
    borderRadius: "10px",
    textTransform: "none",
    fontSize: "1rem",
    fontWeight: 600,
  },

  backContainer: {
    marginTop: "5px",
  },

  backIcon: {
    color: "#1976d2",
    fontSize: "20px",
  },

  link: {
    textDecoration: "none",
    color: "#1976d2",
    fontWeight: 500,
  },
};

export default ForgetPassword;