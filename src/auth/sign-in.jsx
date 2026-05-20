import React, { useState } from "react";
import {
  signInWithEmailAndPassword,
  signInWithPopup,
} from "firebase/auth";
import { ref, set } from "firebase/database";
import { auth, googleProvider, database } from "../lib/firebase";
import { useNavigate, Link } from "react-router-dom";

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
import LoginIcon from "@mui/icons-material/Login";
import EmailIcon from "@mui/icons-material/Email";
import LockIcon from "@mui/icons-material/Lock";
import StorageIcon from "@mui/icons-material/Storage";
import CloseIcon from "@mui/icons-material/Close";
import VisibilityIcon from "@mui/icons-material/Visibility";
import VisibilityOffIcon from "@mui/icons-material/VisibilityOff";

// Custom Google Icon Component
const CustomGoogleIcon = () => (
  <svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M21.1 11.2C21.1 10.5 21 9.8 20.9 9.2H11V13.1H16.8C16.5 14.7 15.6 16 14.2 16.8V19.9H17.8C19.9 18 21.1 15 21.1 11.2Z" fill="#4285F4"/>
    <path d="M11 21.5C14.2 21.5 16.9 20.4 18.8 18.7L15.3 15.8C14.2 16.5 12.8 17 11 17C8 17 5.4 14.9 4.5 12.1H0.8V15.3C2.7 19 6.5 21.5 11 21.5Z" fill="#34A853"/>
    <path d="M4.5 12.1C4.2 11.1 4.2 10 4.5 8.9V5.7H0.8C-0.3 8 -0.3 10.5 0.8 12.8L4.5 12.1Z" fill="#FBBC05"/>
    <path d="M11 4.1C13 4.1 14.7 4.8 16.1 6.1L19.3 2.9C17.2 1 14.3 0 11 0C6.5 0 2.7 2.5 0.8 6.3L4.5 9.5C5.4 6.7 8 4.1 11 4.1Z" fill="#EA4335"/>
  </svg>
);

const SignIn = () => {
  const navigate = useNavigate();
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

  // Email Password Login
  const handleEmailLogin = async (e) => {
    e.preventDefault();
    
    if (!email || !password) {
      showDialog("Validation Error", "Please fill in all fields");
      return;
    }

    setLoading(true);

    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;

      await set(ref(database, "users/" + user.uid), {
        uid: user.uid,
        email: user.email,
        lastLogin: new Date().toISOString(),
      });

      showDialog("Success", "Login successful! Redirecting...", "success");
      
      setTimeout(() => {
        navigate("/user-home");
      }, 1500);
    } catch (error) {
      let errorMessage = "Login failed. Please try again.";
      switch (error.code) {
        case "auth/invalid-email":
          errorMessage = "Invalid email address format.";
          break;
        case "auth/user-disabled":
          errorMessage = "This account has been disabled.";
          break;
        case "auth/user-not-found":
          errorMessage = "No account found with this email.";
          break;
        case "auth/wrong-password":
          errorMessage = "Incorrect password. Please try again.";
          break;
        default:
          errorMessage = error.message;
      }
      showDialog("Login Failed", errorMessage);
    } finally {
      setLoading(false);
    }
  };

  // Google Login
  const handleGoogleLogin = async () => {
    setLoading(true);

    try {
      const result = await signInWithPopup(auth, googleProvider);
      const user = result.user;

      await set(ref(database, "users/" + user.uid), {
        uid: user.uid,
        name: user.displayName,
        email: user.email,
        profilePhoto: user.photoURL,
        lastLogin: new Date().toISOString(),
      });

      showDialog("Success", "Google login successful! Redirecting...", "success");
      
      setTimeout(() => {
        navigate("/user-home");
      }, 1500);
    } catch (error) {
      let errorMessage = "Google login failed. Please try again.";
      if (error.code === "auth/popup-closed-by-user") {
        errorMessage = "Sign-in popup was closed. Please try again.";
      } else if (error.code === "auth/account-exists-with-different-credential") {
        errorMessage = "An account already exists with the same email address using different sign-in method.";
      }
      showDialog("Google Login Failed", errorMessage);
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
            Welcome Back
          </Typography>
          <Typography sx={styles.subHeading}>
            Sign in to your distributed database account
          </Typography>

          {/* Form */}
          <Box component="form" onSubmit={handleEmailLogin} sx={styles.form}>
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

            {/* Forgot Password Link */}
            <Box sx={styles.forgotLinkWrapper}>
              <Link to="/forget-password" style={styles.forgotLink}>
                Forgot password?
              </Link>
            </Box>

            {/* Sign In Button */}
            <Button
              type="submit"
              variant="contained"
              disabled={loading}
              startIcon={!loading && <LoginIcon />}
              sx={styles.signInBtn}
            >
              {loading ? <CircularProgress size={24} color="inherit" /> : "Sign In"}
            </Button>

            <Divider sx={styles.divider}>or continue with</Divider>

            {/* Google Button with Custom Icon */}
            <Button
              variant="outlined"
              disabled={loading}
              startIcon={<CustomGoogleIcon />}
              onClick={handleGoogleLogin}
              sx={styles.googleBtn}
            >
              Continue with Google
            </Button>

            {/* Sign Up Link */}
            <Box sx={styles.signUpWrapper}>
              <Typography variant="body2" sx={styles.signUpText}>
                Don't have an account?{" "}
                <Link to="/sign-up" style={styles.signUpLink}>
                  Create an account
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
  forgotLinkWrapper: {
    textAlign: "right",
    marginTop: "-10px",
  },
  forgotLink: {
    textDecoration: "none",
    color: "#3B82F6",
    fontSize: "0.875rem",
    fontWeight: 500,
    transition: "color 0.2s ease",
    "&:hover": {
      color: "#2563EB",
      textDecoration: "underline",
    },
  },
  signInBtn: {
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
  divider: {
    my: 1,
    "&::before, &::after": {
      borderColor: "#E2E8F0",
      borderWidth: "1px",
    },
    "& .MuiDivider-wrapper": {
      color: "#94A3B8",
      fontSize: "0.875rem",
      fontWeight: 500,
    },
  },
  googleBtn: {
    padding: "12px 20px",
    borderRadius: "16px",
    textTransform: "none",
    fontSize: "0.95rem",
    fontWeight: 600,
    borderColor: "#E2E8F0",
    borderWidth: "1.5px",
    color: "#1E293B",
    gap: "12px",
    "&:hover": {
      borderColor: "#CBD5E1",
      backgroundColor: "#F8FAFC",
      boxShadow: "0 2px 8px rgba(0, 0, 0, 0.04)",
    },
  },
  signUpWrapper: {
    textAlign: "center",
    mt: 1,
  },
  signUpText: {
    color: "#64748B",
    fontSize: "0.875rem",
  },
  signUpLink: {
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

export default SignIn;