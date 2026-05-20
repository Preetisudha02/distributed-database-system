import React, {
  useEffect,
  useState,
} from "react";

import {
  onAuthStateChanged,
} from "firebase/auth";

import {
  ref,
  get,
  update,
} from "firebase/database";

import {
  auth,
  database,
} from "../lib/firebase";

import {
  uploadProfileImage,
  deleteGithubFile,
} from "../lib/githubupload";

// MUI
import {
  Box,
  Paper,
  Typography,
  Avatar,
  Button,
  TextField,
  Stack,
  CircularProgress,
  Divider,
  Chip,
  Snackbar,
  Alert,
} from "@mui/material";

// Icons
import EditIcon from "@mui/icons-material/Edit";
import SaveIcon from "@mui/icons-material/Save";
import PersonIcon from "@mui/icons-material/Person";
import SchoolIcon from "@mui/icons-material/School";
import CakeIcon from "@mui/icons-material/Cake";
import EmailIcon from "@mui/icons-material/Email";
import CloudUploadIcon from "@mui/icons-material/CloudUpload";
import VerifiedUserIcon from "@mui/icons-material/VerifiedUser";
import Layout from '../layout/layout';

const Profile = () => {
  // =========================
  // States
  // =========================

  const [userData, setUserData] =
    useState(null);

  const [editMode, setEditMode] =
    useState(false);

  const [loading, setLoading] =
    useState(false);

  const [selectedFile, setSelectedFile] =
    useState(null);

  const [formData, setFormData] =
    useState({
      name: "",
      email: "",
      dob: "",
      education: "",
      profilePhoto: "",
    });

  // Snackbar
  const [snackbar, setSnackbar] =
    useState({
      open: false,
      message: "",
      severity: "success",
    });

  // =========================
  // Snackbar Functions
  // =========================

  const showSnackbar = (
    message,
    severity = "success"
  ) => {
    setSnackbar({
      open: true,
      message,
      severity,
    });
  };

  const handleCloseSnackbar =
    () => {
      setSnackbar({
        ...snackbar,
        open: false,
      });
    };

  // =========================
  // Fetch User Data
  // =========================

  useEffect(() => {
    const unsubscribe =
      onAuthStateChanged(
        auth,
        async (user) => {
          if (user) {
            try {
              const snapshot =
                await get(
                  ref(
                    database,
                    "users/" +
                      user.uid
                  )
                );

              if (
                snapshot.exists()
              ) {
                const data =
                  snapshot.val();

                setUserData(
                  data
                );

                setFormData({
                  name:
                    data.name ||
                    "",

                  email:
                    data.email ||
                    "",

                  dob:
                    data.dob ||
                    "",

                  education:
                    data.education ||
                    "",

                  profilePhoto:
                    data.profilePhoto ||
                    "",
                });
              }
            } catch (error) {
              showSnackbar(
                error.message,
                "error"
              );
            }
          }
        }
      );

    return () =>
      unsubscribe();
  }, []);

  // =========================
  // Input Change
  // =========================

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]:
        e.target.value,
    });
  };

  // =========================
  // File Change
  // =========================

  const handleFileChange =
    (e) => {
      const file =
        e.target.files[0];

      if (file) {
        setSelectedFile(
          file
        );

        // Preview
        setFormData({
          ...formData,

          profilePhoto:
            URL.createObjectURL(
              file
            ),
        });

        showSnackbar(
          "Image Selected Successfully",
          "success"
        );
      }
    };

  // =========================
  // Save Profile
  // =========================

  const handleSave =
    async () => {
      const user =
        auth.currentUser;

      if (!user) return;

      try {
        setLoading(true);

        let finalImageUrl =
          userData?.profilePhoto ||
          "";

        let repoName =
          userData?.repoName ||
          "";

        let fileName =
          userData?.fileName ||
          "";

        // =====================
        // Upload New Image
        // =====================

        if (selectedFile) {

          // Delete Old Image
          if (
            repoName &&
            fileName
          ) {
            await deleteGithubFile(
              fileName,
              repoName
            );
          }

          // Upload New Image
          const uploadResult =
            await uploadProfileImage(
              selectedFile,
              user.uid
            );

          finalImageUrl =
            uploadResult.imageUrl;

          repoName =
            uploadResult.repo;

          fileName =
            uploadResult.fileName;
        }

        // =====================
        // Update Firebase
        // =====================

        await update(
          ref(
            database,
            "users/" +
              user.uid
          ),
          {
            name:
              formData.name,

            dob:
              formData.dob,

            education:
              formData.education,

            profilePhoto:
              finalImageUrl,

            repoName,

            fileName,
          }
        );

        setUserData({
          ...userData,

          ...formData,

          profilePhoto:
            finalImageUrl,
        });

        setEditMode(false);

        showSnackbar(
          "Profile Updated Successfully",
          "success"
        );
      } catch (error) {
        showSnackbar(
          error.message,
          "error"
        );
      } finally {
        setLoading(false);
      }
    };

  return (
    <>
    <Layout/>
    <Box sx={styles.container}>
      <Paper
        elevation={4}
        sx={styles.card}
      >
        {/* Header */}
        <Box sx={styles.header}>
          <Avatar
            src={
              formData.profilePhoto
            }
            sx={styles.avatar}
          />

          <Typography
            variant="h4"
            sx={styles.heading}
          >
            My Profile
          </Typography>

          <Chip
            icon={
              <VerifiedUserIcon />
            }
            label="Authenticated User"
            color="primary"
            sx={styles.chip}
          />
        </Box>

        <Divider
          sx={{
            mb: 4,
          }}
        />

        {/* Upload Button */}
        {editMode && (
          <Button
            component="label"
            variant="outlined"
            startIcon={
              <CloudUploadIcon />
            }
            sx={styles.uploadBtn}
          >
            Upload Profile Image

            <input
              hidden
              type="file"
              accept="image/*"
              onChange={
                handleFileChange
              }
            />
          </Button>
        )}

        {/* Form */}
        <Stack spacing={3}>
          {/* Name */}
          <Box sx={styles.inputBox}>
            <PersonIcon
              sx={styles.icon}
            />

            <TextField
              fullWidth
              label="Full Name"
              name="name"
              value={
                formData.name
              }
              onChange={
                handleChange
              }
              disabled={
                !editMode
              }
            />
          </Box>

          {/* Email */}
          <Box sx={styles.inputBox}>
            <EmailIcon
              sx={styles.icon}
            />

            <TextField
              fullWidth
              label="Email Address"
              value={
                formData.email
              }
              disabled
            />
          </Box>

          {/* DOB */}
          <Box sx={styles.inputBox}>
            <CakeIcon
              sx={styles.icon}
            />

            <TextField
              fullWidth
              type="date"
              label="Date Of Birth"
              name="dob"
              value={
                formData.dob
              }
              onChange={
                handleChange
              }
              disabled={
                !editMode
              }
              InputLabelProps={{
                shrink: true,
              }}
            />
          </Box>

          {/* Education */}
          <Box sx={styles.inputBox}>
            <SchoolIcon
              sx={styles.icon}
            />

            <TextField
              fullWidth
              label="Education"
              name="education"
              value={
                formData.education
              }
              onChange={
                handleChange
              }
              disabled={
                !editMode
              }
            />
          </Box>

          {/* Buttons */}
          {!editMode ? (
            <Button
              variant="contained"
              startIcon={
                <EditIcon />
              }
              sx={styles.editBtn}
              onClick={() =>
                setEditMode(
                  true
                )
              }
            >
              Edit Profile
            </Button>
          ) : (
            <Button
              variant="contained"
              color="success"
              startIcon={
                loading ? null : (
                  <SaveIcon />
                )
              }
              sx={styles.saveBtn}
              onClick={
                handleSave
              }
              disabled={
                loading
              }
            >
              {loading ? (
                <CircularProgress
                  size={24}
                  color="inherit"
                />
              ) : (
                "Save Changes"
              )}
            </Button>
          )}
        </Stack>
      </Paper>

      {/* Snackbar */}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={4000}
        onClose={
          handleCloseSnackbar
        }
        anchorOrigin={{
          vertical: "top",
          horizontal: "center",
        }}
      >
        <Alert
          onClose={
            handleCloseSnackbar
          }
          severity={
            snackbar.severity
          }
          variant="filled"
          sx={{
            width: "100%",
            borderRadius: "12px",
            fontWeight: 600,
          }}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Box>
    </>
  );
};

// =========================
// Styles
// =========================

const styles = {
  container: {
    minHeight: "100vh",
      mt:-10,

    background:
      "linear-gradient(to bottom, #ffffff, #f5f7fa)",

    display: "flex",

    justifyContent:
      "center",

    alignItems: "center",
    marginBottom:"40px",

    padding: {
      xs: "20px",
      sm: "40px",
    },
  },

  card: {
    width: "100%",

    maxWidth: "550px",

    borderRadius: "28px",

    padding: {
      xs: "30px 20px",
      sm: "45px 40px",
    },

    boxShadow:
      "0px 10px 40px rgba(0,0,0,0.08)",
  },

  header: {
    display: "flex",

    flexDirection: "column",

    alignItems: "center",

    marginBottom: "20px",
  },

  avatar: {
    width: 130,

    height: 130,

    marginBottom: "20px",

    border:
      "4px solid #1976d2",

    boxShadow:
      "0px 8px 20px rgba(25,118,210,0.3)",
  },

  heading: {
    fontWeight: 800,

    marginBottom: "12px",

    textAlign: "center",

    color: "#111",
  },

  chip: {
    fontWeight: 600,

    borderRadius: "10px",
  },

  uploadBtn: {
    marginBottom: "30px",

    borderRadius: "12px",

    textTransform: "none",

    padding: "12px",

    fontWeight: 600,
  },

  inputBox: {
    display: "flex",

    alignItems: "center",

    gap: "15px",
  },

  icon: {
    color: "#1976d2",

    fontSize: "30px",
  },

  editBtn: {
    marginTop: "10px",

    padding: "14px",

    borderRadius: "14px",

    textTransform: "none",

    fontSize: "1rem",

    fontWeight: 700,

    boxShadow:
      "0px 5px 15px rgba(25,118,210,0.3)",
  },

  saveBtn: {
    marginTop: "10px",

    padding: "14px",

    borderRadius: "14px",

    textTransform: "none",

    fontSize: "1rem",

    fontWeight: 700,

    boxShadow:
      "0px 5px 15px rgba(46,125,50,0.3)",
  },
};

export default Profile;