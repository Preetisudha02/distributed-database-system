import React, { useState } from "react";
import {
  createUserWithEmailAndPassword,
  updateProfile,
} from "firebase/auth";
import { ref, set } from "firebase/database";
import { auth, database } from "../lib/firebase";
import { Link, useNavigate } from "react-router-dom";

// MUI
import {
  Box,
  Paper,
  Typography,
  TextField,
  Button,
  Divider,
  Container,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogContentText,
  DialogActions,
  IconButton,
  CircularProgress,
  InputAdornment,
} from "@mui/material";

// MUI Icons
import PersonIcon from "@mui/icons-material/Person";
import EmailIcon from "@mui/icons-material/Email";
import LockIcon from "@mui/icons-material/Lock";
import StorageIcon from "@mui/icons-material/Storage";
import CloseIcon from "@mui/icons-material/Close";
import VisibilityIcon from "@mui/icons-material/Visibility";
import VisibilityOffIcon from "@mui/icons-material/VisibilityOff";

const SignUp = () => {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  // Dialog state
  const [dialog, setDialog] = useState({
    open: false,
    title: "",
    message: "",
    type: "success",
  });

  const showDialog = (title, message, type = "error") => {
    setDialog({ open: true, title, message, type });
  };

  const handleCloseDialog = () => {
    setDialog({ open: false, title: "", message: "", type: "success" });
  };

  // Validation
  const validateForm = () => {
    if (!name.trim()) {
      showDialog("Validation Error", "Please enter your full name");
      return false;
    }
    if (!email) {
      showDialog("Validation Error", "Please enter your email address");
      return false;
    }
    if (!password) {
      showDialog("Validation Error", "Please enter a password");
      return false;
    }
    if (password.length < 6) {
      showDialog("Validation Error", "Password must be at least 6 characters");
      return false;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      showDialog("Validation Error", "Please enter a valid email address");
      return false;
    }
    return true;
  };

  // Create Account
  const handleSignUp = async (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    setLoading(true);

    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;

      // Update User Profile
      await updateProfile(user, {
        displayName: name,
      });

      // Store User Data in Realtime Database
      await set(ref(database, "users/" + user.uid), {
        uid: user.uid,
        name: name,
        email: user.email,
        createdAt: new Date().toISOString(),
      });

      showDialog("Success", "Account created successfully! Redirecting...", "success");

      setTimeout(() => {
        navigate("/user-home");
      }, 1500);
    } catch (error) {
      let errorMessage = "Account creation failed. Please try again.";
      switch (error.code) {
        case "auth/email-already-in-use":
          errorMessage = "An account already exists with this email address.";
          break;
        case "auth/invalid-email":
          errorMessage = "Invalid email address format.";
          break;
        case "auth/weak-password":
          errorMessage = "Password is too weak. Please use a stronger password.";
          break;
        case "auth/operation-not-allowed":
          errorMessage = "Email/password accounts are not enabled. Please contact support.";
          break;
        default:
          errorMessage = error.message;
      }
      showDialog("Sign Up Failed", errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box sx={styles.container}>
      <Container maxWidth="sm" sx={styles.innerContainer}>
        <Paper elevation={0} sx={styles.card}>
          {/* Logo Section */}
          <Box sx={styles.logoWrapper}>
            <Box sx={styles.logoBox}>
              <StorageIcon sx={styles.logo} />
            </Box>
          </Box>

          {/* Heading */}
          <Typography variant="h4" sx={styles.heading}>
            Create Account
          </Typography>
          <Typography sx={styles.subHeading}>
            Join the distributed database system
          </Typography>

          {/* Form */}
          <Box component="form" onSubmit={handleSignUp} sx={styles.form}>
            {/* Name Field */}
            <Box sx={styles.inputWrapper}>
              <TextField
                fullWidth
                label="Full Name"
                variant="outlined"
                value={name}
                onChange={(e) => setName(e.target.value)}
                disabled={loading}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <PersonIcon sx={styles.inputIcon} />
                    </InputAdornment>
                  ),
                }}
                sx={styles.textField}
              />
            </Box>

            {/* Email Field */}
            <Box sx={styles.inputWrapper}>
              <TextField
                fullWidth
                type="email"
                label="Email Address"
                variant="outlined"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={loading}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <EmailIcon sx={styles.inputIcon} />
                    </InputAdornment>
                  ),
                }}
                sx={styles.textField}
              />
            </Box>

            {/* Password Field with Eye Icon */}
            <Box sx={styles.inputWrapper}>
              <TextField
                fullWidth
                type={showPassword ? "text" : "password"}
                label="Password"
                variant="outlined"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                disabled={loading}
                helperText="Password must be at least 6 characters"
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <LockIcon sx={styles.inputIcon} />
                    </InputAdornment>
                  ),
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton
                        onClick={() => setShowPassword(!showPassword)}
                        edge="end"
                        sx={styles.eyeIcon}
                        disabled={loading}
                      >
                        {showPassword ? (
                          <VisibilityOffIcon sx={styles.eyeIconSvg} />
                        ) : (
                          <VisibilityIcon sx={styles.eyeIconSvg} />
                        )}
                      </IconButton>
                    </InputAdornment>
                  ),
                }}
                sx={styles.textField}
              />
            </Box>

            <Divider sx={styles.divider} />

            {/* Sign Up Button */}
            <Button
              type="submit"
              variant="contained"
              disabled={loading}
              sx={styles.signUpBtn}
            >
              {loading ? <CircularProgress size={24} color="inherit" /> : "Create Account"}
            </Button>

            {/* Sign In Link */}
            <Box sx={styles.signInWrapper}>
              <Typography variant="body2" sx={styles.signInText}>
                Already have an account?{" "}
                <Link to="/sign-in" style={styles.signInLink}>
                  Sign In
                </Link>
              </Typography>
            </Box>
          </Box>
        </Paper>
      </Container>

      {/* Custom Dialog */}
      <Dialog
        open={dialog.open}
        onClose={handleCloseDialog}
        maxWidth="xs"
        fullWidth
        PaperProps={{
          sx: styles.dialogPaper,
        }}
      >
        <DialogTitle sx={styles.dialogTitle}>
          <Typography variant="h6" sx={styles.dialogTitleText}>
            {dialog.title}
          </Typography>
          <IconButton onClick={handleCloseDialog} size="small" sx={styles.dialogCloseBtn}>
            <CloseIcon fontSize="small" />
          </IconButton>
        </DialogTitle>
        <DialogContent dividers sx={styles.dialogContent}>
          <DialogContentText sx={styles.dialogMessage}>
            {dialog.message}
          </DialogContentText>
        </DialogContent>
        <DialogActions sx={styles.dialogActions}>
          <Button
            onClick={handleCloseDialog}
            variant="contained"
            sx={styles.dialogButton}
          >
            Got it
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

const styles = {
  container: {
    minHeight: "100vh",
    width: "100%",
    backgroundColor: "#FFFFFF",
    display: "flex",
    alignItems: "center",
    py: { xs: 4, sm: 6, md: 8 },
  },
  innerContainer: {
    px: { xs: 2, sm: 3 },
  },
  card: {
    width: "100%",
    maxWidth: "480px",
    mx: "auto",
    padding: { xs: "32px 24px", sm: "48px 40px" },
    borderRadius: "28px",
    backgroundColor: "#FFFFFF",
    boxShadow: "0 20px 35px -12px rgba(0, 0, 0, 0.08), 0 1px 2px rgba(0, 0, 0, 0.02)",
    border: "1px solid #F1F5F9",
  },
  logoWrapper: {
    display: "flex",
    justifyContent: "center",
    mb: 3,
  },
  logoBox: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    width: { xs: 70, sm: 80 },
    height: { xs: 70, sm: 80 },
    borderRadius: "24px",
    background: "linear-gradient(145deg, #EFF6FF 0%, #DBEAFE 100%)",
    boxShadow: "0 12px 24px -8px rgba(37, 99, 235, 0.15)",
  },
  logo: {
    fontSize: { xs: 40, sm: 46 },
    color: "#3B82F6",
  },
  heading: {
    textAlign: "center",
    fontWeight: 800,
    fontSize: { xs: "1.75rem", sm: "2rem" },
    color: "#0F172A",
    letterSpacing: "-0.02em",
    mb: 1,
  },
  subHeading: {
    textAlign: "center",
    color: "#64748B",
    fontSize: "0.95rem",
    mb: { xs: 4, sm: 5 },
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "22px",
  },
  inputWrapper: {
    width: "100%",
  },
  textField: {
    "& .MuiOutlinedInput-root": {
      borderRadius: "16px",
      backgroundColor: "#FFFFFF",
      transition: "all 0.2s ease",
      "&:hover": {
        "& .MuiOutlinedInput-notchedOutline": {
          borderColor: "#94A3B8",
        },
      },
      "&.Mui-focused": {
        "& .MuiOutlinedInput-notchedOutline": {
          borderColor: "#3B82F6",
          borderWidth: "2px",
        },
      },
    },
    "& .MuiInputLabel-root": {
      color: "#64748B",
      "&.Mui-focused": {
        color: "#3B82F6",
      },
    },
    "& .MuiFormHelperText-root": {
      color: "#94A3B8",
      marginLeft: "14px",
    },
  },
  inputIcon: {
    color: "#94A3B8",
    fontSize: "20px",
  },
  eyeIcon: {
    padding: "8px",
    "&:hover": {
      backgroundColor: "#F1F5F9",
    },
  },
  eyeIconSvg: {
    color: "#94A3B8",
    fontSize: "20px",
  },
  divider: {
    my: 1,
    "&::before, &::after": {
      borderColor: "#E2E8F0",
      borderWidth: "1px",
    },
  },
  signUpBtn: {
    padding: "14px 20px",
    borderRadius: "16px",
    textTransform: "none",
    fontSize: "1rem",
    fontWeight: 600,
    backgroundColor: "#3B82F6",
    boxShadow: "0 8px 20px -6px rgba(59, 130, 246, 0.4)",
    "&:hover": {
      backgroundColor: "#2563EB",
      boxShadow: "0 10px 25px -8px rgba(59, 130, 246, 0.5)",
    },
    "&.Mui-disabled": {
      backgroundColor: "#93C5FD",
      opacity: 0.8,
    },
  },
  signInWrapper: {
    textAlign: "center",
    mt: 1,
  },
  signInText: {
    color: "#64748B",
    fontSize: "0.875rem",
  },
  signInLink: {
    textDecoration: "none",
    color: "#3B82F6",
    fontWeight: 600,
    "&:hover": {
      color: "#2563EB",
      textDecoration: "underline",
    },
  },
  // Dialog styles
  dialogPaper: {
    borderRadius: "24px",
    maxWidth: "400px",
    boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.25)",
  },
  dialogTitle: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "20px 24px 16px 24px",
    backgroundColor: "#FFFFFF",
    borderBottom: "none",
  },
  dialogTitleText: {
    fontWeight: 700,
    fontSize: "1.25rem",
    color: "#0F172A",
  },
  dialogCloseBtn: {
    color: "#94A3B8",
    "&:hover": {
      backgroundColor: "#F1F5F9",
    },
  },
  dialogContent: {
    padding: "8px 24px 20px 24px",
  },
  dialogMessage: {
    color: "#475569",
    fontSize: "0.95rem",
    lineHeight: 1.5,
  },
  dialogActions: {
    padding: "16px 24px 24px 24px",
  },
  dialogButton: {
    borderRadius: "14px",
    textTransform: "none",
    fontWeight: 600,
    padding: "8px 24px",
    backgroundColor: "#3B82F6",
    boxShadow: "none",
    "&:hover": {
      backgroundColor: "#2563EB",
      boxShadow: "none",
    },
  },
};

export default SignUp;