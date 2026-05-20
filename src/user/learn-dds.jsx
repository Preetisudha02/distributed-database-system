import React from "react";

// Layout
import Layout from "../layout/layout";

import {
  useNavigate,
} from "react-router-dom";

// MUI
import {
  Box,
  Paper,
  Typography,
  Stack,
  Divider,
  AppBar,
  Toolbar,
  IconButton,
} from "@mui/material";

// Icons
import ArrowBackIosNewIcon from "@mui/icons-material/ArrowBackIosNew";
import StorageIcon from "@mui/icons-material/Storage";
import CloudUploadIcon from "@mui/icons-material/CloudUpload";
import HubIcon from "@mui/icons-material/Hub";
import RestoreIcon from "@mui/icons-material/Restore";
import DeleteIcon from "@mui/icons-material/Delete";
import SecurityIcon from "@mui/icons-material/Security";
import AccountTreeIcon from "@mui/icons-material/AccountTree";
import CloudDoneIcon from "@mui/icons-material/CloudDone";

const LearnDDS = () => {
  const navigate =
    useNavigate();

  const processSteps = [
    {
      icon: <StorageIcon />,
      title:
        "Firebase Realtime Database",
      description:
        "Firebase acts as the main centralized database where all user information and authentication data are stored securely in real time.",
    },

    {
      icon: (
        <CloudUploadIcon />
      ),
      title:
        "Create Backup",
      description:
        "When the user clicks Create Backup, all user data is converted into JSON format for distributed backup processing.",
    },

    {
      icon: <HubIcon />,
      title:
        "Distributed GitHub Nodes",
      description:
        "The backup JSON file is randomly stored inside multiple GitHub repositories like DDS-1, DDS-2, DDS-3, and DDS-4.",
    },

    {
      icon: <CloudDoneIcon />,
      title:
        "Store Backup Metadata",
      description:
        "The GitHub backup URL, repository name, file name, and timestamp are stored back into Firebase database.",
    },

    {
      icon: <RestoreIcon />,
      title:
        "Restore Backup",
      description:
        "Users can restore backup files from GitHub repositories back into Firebase Realtime Database.",
    },

    {
      icon: <DeleteIcon />,
      title:
        "Delete Backup",
      description:
        "Users can permanently remove backup files from GitHub repositories using GitHub REST API.",
    },

    {
      icon: <SecurityIcon />,
      title:
        "Authentication Layer",
      description:
        "Firebase Authentication provides secure Email/Password login and Google Authentication for users.",
    },

    {
      icon: (
        <AccountTreeIcon />
      ),
      title:
        "Distributed Database System",
      description:
        "This architecture simulates a Distributed Database System with replication, distributed storage, backup recovery, fault tolerance, and decentralized cloud nodes.",
    },
  ];

  return (
    <>
      <Layout />

      {/* ========================= */}
      {/* App Bar */}
      {/* ========================= */}

      <AppBar
        position="fixed"
        elevation={1}
        sx={styles.appBar}
      >
        <Toolbar>
          <IconButton
            onClick={() =>
              navigate(-1)
            }
            sx={styles.backBtn}
          >
            <ArrowBackIosNewIcon />
          </IconButton>

          <Typography
            variant="h6"
            sx={styles.appBarTitle}
          >
            Learn DDS
          </Typography>
        </Toolbar>
      </AppBar>

      {/* ========================= */}
      {/* Main Container */}
      {/* ========================= */}

      <Box sx={styles.container}>
        <Paper
          elevation={4}
          sx={styles.card}
        >
          {/* Heading */}
          <Box sx={styles.header}>
            <AccountTreeIcon
              sx={styles.mainIcon}
            />

            <Typography
              variant="h4"
              sx={styles.heading}
            >
              Distributed
              Database System
            </Typography>

            <Typography
              sx={styles.subHeading}
            >
              Firebase +
              GitHub Backup
              Architecture
            </Typography>
          </Box>

          <Divider
            sx={{
              mb: 4,
            }}
          />

          {/* ========================= */}
          {/* DDS Diagram */}
          {/* ========================= */}

          <Paper
            elevation={0}
            sx={styles.diagramBox}
          >
            <Typography
              sx={
                styles.diagramTitle
              }
            >
              System Architecture
            </Typography>

            <Box
              sx={
                styles.diagram
              }
            >
              <Typography
                sx={
                  styles.node
                }
              >
                User
              </Typography>

              <Typography
                sx={
                  styles.arrow
                }
              >
                ↓
              </Typography>

              <Typography
                sx={
                  styles.node
                }
              >
                React App
              </Typography>

              <Typography
                sx={
                  styles.arrow
                }
              >
                ↓
              </Typography>

              <Typography
                sx={
                  styles.firebaseNode
                }
              >
                Firebase
                Realtime DB
              </Typography>

              <Typography
                sx={
                  styles.arrow
                }
              >
                ↓
              </Typography>

              <Typography
                sx={
                  styles.backupText
                }
              >
                Distributed
                Backup
              </Typography>

              <Box
                sx={
                  styles.repoContainer
                }
              >
                <Typography
                  sx={
                    styles.repo
                  }
                >
                  DDS-1
                </Typography>

                <Typography
                  sx={
                    styles.repo
                  }
                >
                  DDS-2
                </Typography>

                <Typography
                  sx={
                    styles.repo
                  }
                >
                  DDS-3
                </Typography>

                <Typography
                  sx={
                    styles.repo
                  }
                >
                  DDS-4
                </Typography>
              </Box>
            </Box>
          </Paper>

          {/* ========================= */}
          {/* Process Steps */}
          {/* ========================= */}

          <Stack spacing={3}>
            {processSteps.map(
              (
                step,
                index
              ) => (
                <Paper
                  key={index}
                  elevation={1}
                  sx={
                    styles.stepCard
                  }
                >
                  <Box
                    sx={
                      styles.iconBox
                    }
                  >
                    {step.icon}
                  </Box>

                  <Box>
                    <Typography
                      sx={
                        styles.stepTitle
                      }
                    >
                      {step.title}
                    </Typography>

                    <Typography
                      sx={
                        styles.stepDesc
                      }
                    >
                      {
                        step.description
                      }
                    </Typography>
                  </Box>
                </Paper>
              )
            )}
          </Stack>

          {/* Footer */}
          <Box sx={styles.footer}>
            <Typography
              sx={
                styles.footerText
              }
            >
              Distributed
              Database System
              Project Using
              React JS,
              Firebase,
              GitHub API &
              Material UI
            </Typography>
          </Box>
        </Paper>
      </Box>
    </>
  );
};

// =========================
// Styles
// =========================

const styles = {
  appBar: {
    backgroundColor:
      "#ffffff",

    color: "#111",

    borderBottom:
      "1px solid #eee",
  },

  backBtn: {
    color: "#111",
  },

  appBarTitle: {
    fontWeight: 700,
  },

  container: {
    minHeight: "100vh",


    background:
      "linear-gradient(to bottom, #ffffff, #f5f7fa)",

    display: "flex",

    justifyContent:
      "center",

    alignItems: "center",
        mt:-10,
        mb:5,

    padding: {
      xs: "100px 20px 30px",
      sm: "110px 40px 40px",
    
    },
  },

  card: {
    width: "100%",

    maxWidth: "950px",

    borderRadius: "28px",

    padding: {
      xs: "25px 18px",
      sm: "45px 40px",
    },

    boxShadow:
      "0px 10px 40px rgba(0,0,0,0.08)",
  },

  header: {
    display: "flex",

    flexDirection: "column",

    alignItems: "center",

    textAlign: "center",

    marginBottom: "20px",
  },

  mainIcon: {
    fontSize: "80px",

    color: "#1976d2",

    marginBottom: "15px",
  },

  heading: {
    fontWeight: 800,

    marginBottom: "10px",

    color: "#111",

    fontSize: {
      xs: "2rem",
      sm: "2.5rem",
    },
  },

  subHeading: {
    color: "#666",

    fontSize: "15px",
  },

  diagramBox: {
    background:
      "#f8fafc",

    padding: "30px",

    borderRadius: "22px",

    marginBottom: "40px",
  },

  diagramTitle: {
    textAlign: "center",

    fontWeight: 700,

    fontSize: "1.2rem",

    marginBottom: "25px",
  },

  diagram: {
    display: "flex",

    flexDirection: "column",

    alignItems: "center",

    gap: "10px",
  },

  node: {
    background:
      "#1976d2",

    color: "#fff",

    padding:
      "12px 25px",

    borderRadius: "12px",

    fontWeight: 700,
  },

  firebaseNode: {
    background:
      "#ff9800",

    color: "#fff",

    padding:
      "14px 30px",

    borderRadius: "14px",

    fontWeight: 700,

    textAlign: "center",
  },

  arrow: {
    fontSize: "25px",

    fontWeight: 700,

    color: "#555",
  },

  backupText: {
    fontWeight: 700,

    color: "#333",

    marginTop: "10px",
  },

  repoContainer: {
    display: "flex",

    flexWrap: "wrap",

    justifyContent:
      "center",

    gap: "12px",

    marginTop: "10px",
  },

  repo: {
    background:
      "#4caf50",

    color: "#fff",

    padding:
      "10px 18px",

    borderRadius: "10px",

    fontWeight: 700,
  },

  stepCard: {
    display: "flex",

    alignItems: "flex-start",

    gap: "18px",

    padding: "20px",

    borderRadius: "18px",

    transition:
      "0.3s ease",

    "&:hover": {
      transform:
        "translateY(-3px)",

      boxShadow:
        "0px 8px 25px rgba(0,0,0,0.08)",
    },
  },

  iconBox: {
    minWidth: "60px",

    minHeight: "60px",

    display: "flex",

    justifyContent:
      "center",

    alignItems: "center",

    borderRadius: "15px",

    background:
      "#1976d2",

    color: "#fff",

    fontSize: "30px",
  },

  stepTitle: {
    fontWeight: 700,

    fontSize: "1.1rem",

    marginBottom: "8px",

    color: "#111",
  },

  stepDesc: {
    color: "#555",

    lineHeight: 1.8,

    fontSize: "15px",
  },

  footer: {
    marginTop: "40px",

    textAlign: "center",
  },

  footerText: {
    color: "#777",

    fontWeight: 600,

    fontSize: "14px",
  },
};

export default LearnDDS;