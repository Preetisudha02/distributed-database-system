// src/user/back-up.jsx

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
  createBackup,
  restoreBackup,
  deleteBackup,
} from "../lib/backupSystem";

// Layout
import Layout from "../layout/layout";

// MUI
import {
  Box,
  Paper,
  Typography,
  Button,
  Stack,
  Chip,
  Divider,
  Snackbar,
  Alert,
  CircularProgress,
  Card,
  CardContent,
} from "@mui/material";

// Icons
import BackupIcon from "@mui/icons-material/Backup";
import RestoreIcon from "@mui/icons-material/Restore";
import DeleteIcon from "@mui/icons-material/Delete";
import StorageIcon from "@mui/icons-material/Storage";
import CloudDoneIcon from "@mui/icons-material/CloudDone";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import NotesIcon from "@mui/icons-material/Notes";
import PersonIcon from "@mui/icons-material/Person";
import DataObjectIcon from "@mui/icons-material/DataObject";

const Backup = () => {
  // =========================
  // STATES
  // =========================

  const [userData, setUserData] =
    useState(null);

  const [loading, setLoading] =
    useState(false);

  const [notesCount, setNotesCount] =
    useState(0);

  // Snackbar
  const [snackbar, setSnackbar] =
    useState({
      open: false,
      message: "",
      severity: "success",
    });

  // =========================
  // SNACKBAR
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

  const closeSnackbar = () => {
    setSnackbar({
      ...snackbar,
      open: false,
    });
  };

  // =========================
  // FETCH USER DATA
  // =========================

  useEffect(() => {
    const unsubscribe =
      onAuthStateChanged(
        auth,
        async (user) => {
          if (user) {
            try {
              // USER DATA
              const userSnapshot =
                await get(
                  ref(
                    database,
                    "users/" +
                      user.uid
                  )
                );

              if (
                userSnapshot.exists()
              ) {
                setUserData(
                  userSnapshot.val()
                );
              }

              // NOTES
              const notesSnapshot =
                await get(
                  ref(
                    database,
                    `notes/${user.uid}`
                  )
                );

              if (
                notesSnapshot.exists()
              ) {
                const notes =
                  notesSnapshot.val();

                setNotesCount(
                  Object.keys(
                    notes
                  ).length
                );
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
  // CREATE BACKUP
  // =========================

  const handleCreateBackup =
    async () => {
      try {
        setLoading(true);

        const user =
          auth.currentUser;

        if (!user) return;

        // USER DATA
        const userSnapshot =
          await get(
            ref(
              database,
              "users/" +
                user.uid
            )
          );

        const latestUserData =
          userSnapshot.val();

        // NOTES
        const notesSnapshot =
          await get(
            ref(
              database,
              `notes/${user.uid}`
            )
          );

        const notesData =
          notesSnapshot.val() ||
          {};

        // FULL BACKUP DATA
        const fullBackupData =
          {
            profile:
              latestUserData,

            notes:
              notesData,

            backupCreatedAt:
              new Date().toLocaleString(),
          };

        // CREATE BACKUP
        const backup =
          await createBackup(
            user.uid,
            fullBackupData
          );

        // SAVE BACKUP INFO
        const backupInfo = {
          repo:
            backup.repo,

          backupUrl:
            backup.backupUrl,

          backupFileName:
            backup.fileName,

          lastBackup:
            new Date().toLocaleString(),
        };

        // UPDATE FIREBASE
        await update(
          ref(
            database,
            "users/" +
              user.uid
          ),
          {
            backupInfo,
          }
        );

        setUserData({
          ...latestUserData,
          backupInfo,
        });

        showSnackbar(
          "Backup Created Successfully",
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

  // =========================
  // RESTORE BACKUP
  // =========================

  const handleRestoreBackup =
    async () => {
      try {
        setLoading(true);

        const backupUrl =
          userData?.backupInfo
            ?.backupUrl;

        if (!backupUrl) {
          return showSnackbar(
            "No Backup Found",
            "error"
          );
        }

        // FETCH BACKUP
        const backupData =
          await restoreBackup(
            backupUrl
          );

        // RESTORE PROFILE
        if (
          backupData.profile
        ) {
          await update(
            ref(
              database,
              "users/" +
                auth
                  .currentUser
                  .uid
            ),
            backupData.profile
          );
        }

        // RESTORE NOTES
        if (
          backupData.notes
        ) {
          await update(
            ref(
              database,
              `notes/${auth.currentUser.uid}`
            ),
            backupData.notes
          );
        }

        // REFRESH DATA
        const refreshedData =
          await get(
            ref(
              database,
              "users/" +
                auth
                  .currentUser
                  .uid
            )
          );

        setUserData(
          refreshedData.val()
        );

        showSnackbar(
          "Backup Restored Successfully",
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

  // =========================
  // DELETE BACKUP
  // =========================

  const handleDeleteBackup =
    async () => {
      try {
        setLoading(true);

        const backupInfo =
          userData?.backupInfo;

        if (!backupInfo) {
          return showSnackbar(
            "No Backup Found",
            "error"
          );
        }

        // DELETE FROM GITHUB
        await deleteBackup(
          backupInfo.repo,
          backupInfo.backupFileName
        );

        // REMOVE FIREBASE INFO
        await update(
          ref(
            database,
            "users/" +
              auth.currentUser.uid
          ),
          {
            backupInfo: null,
          }
        );

        setUserData({
          ...userData,
          backupInfo: null,
        });

        showSnackbar(
          "Backup Deleted Successfully",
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
      <Layout />

      <Box sx={styles.container}>
        <Paper
          elevation={4}
          sx={styles.card}
        >
          {/* HEADER */}
          <Box sx={styles.header}>
            <StorageIcon
              sx={styles.mainIcon}
            />

            <Typography
              variant="h4"
              sx={styles.heading}
            >
              DDS Backup System
            </Typography>

            <Typography
              sx={styles.subText}
            >
              Firebase +
              Distributed GitHub
              Repository Backup
              Architecture
            </Typography>
          </Box>

          <Divider
            sx={{ mb: 4 }}
          />

          {/* STATS */}
          <Stack
            direction={{
              xs: "column",
              sm: "row",
            }}
            spacing={2}
            sx={{
              mb: 4,
            }}
          >
            <Card sx={styles.statCard}>
              <CardContent>
                <PersonIcon
                  sx={
                    styles.statIcon
                  }
                />

                <Typography
                  sx={
                    styles.statTitle
                  }
                >
                  User Profile
                </Typography>

                <Typography
                  sx={
                    styles.statValue
                  }
                >
                  Active
                </Typography>
              </CardContent>
            </Card>

            <Card sx={styles.statCard}>
              <CardContent>
                <NotesIcon
                  sx={
                    styles.statIcon
                  }
                />

                <Typography
                  sx={
                    styles.statTitle
                  }
                >
                  Notes
                </Typography>

                <Typography
                  sx={
                    styles.statValue
                  }
                >
                  {notesCount}
                </Typography>
              </CardContent>
            </Card>

            <Card sx={styles.statCard}>
              <CardContent>
                <DataObjectIcon
                  sx={
                    styles.statIcon
                  }
                />

                <Typography
                  sx={
                    styles.statTitle
                  }
                >
                  Backup Status
                </Typography>

                <Typography
                  sx={
                    styles.statValue
                  }
                >
                  {userData?.backupInfo
                    ? "Created"
                    : "None"}
                </Typography>
              </CardContent>
            </Card>
          </Stack>

          {/* BACKUP INFO */}
          {userData?.backupInfo ? (
            <Box sx={styles.infoBox}>
              <Chip
                icon={
                  <CloudDoneIcon />
                }
                label={`Repository : ${userData.backupInfo.repo}`}
                color="primary"
              />

              <Chip
                icon={
                  <AccessTimeIcon />
                }
                label={`Last Backup : ${userData.backupInfo.lastBackup}`}
                color="success"
              />

              <Typography
                sx={
                  styles.backupTitle
                }
              >
                Backup URL
              </Typography>

              <Typography
                sx={
                  styles.backupUrl
                }
              >
                {
                  userData
                    .backupInfo
                    .backupUrl
                }
              </Typography>
            </Box>
          ) : (
            <Typography
              sx={styles.noBackup}
            >
              No Backup Available
            </Typography>
          )}

          {/* BUTTONS */}
          <Stack
            spacing={2}
            sx={{ mt: 4 }}
          >
            {/* CREATE */}
            <Button
              variant="contained"
              startIcon={
                !loading && (
                  <BackupIcon />
                )
              }
              sx={styles.primaryBtn}
              onClick={
                handleCreateBackup
              }
              disabled={loading}
            >
              {loading ? (
                <CircularProgress
                  size={24}
                  color="inherit"
                />
              ) : (
                "Create Full Backup"
              )}
            </Button>

            {/* RESTORE */}
            <Button
              variant="outlined"
              startIcon={
                <RestoreIcon />
              }
              sx={styles.outlineBtn}
              onClick={
                handleRestoreBackup
              }
              disabled={loading}
            >
              Restore Backup
            </Button>

            {/* DELETE */}
            <Button
              variant="contained"
              color="error"
              startIcon={
                <DeleteIcon />
              }
              sx={styles.deleteBtn}
              onClick={
                handleDeleteBackup
              }
              disabled={loading}
            >
              Delete Backup
            </Button>
          </Stack>
        </Paper>

        {/* SNACKBAR */}
        <Snackbar
          open={snackbar.open}
          autoHideDuration={4000}
          onClose={
            closeSnackbar
          }
          anchorOrigin={{
            vertical: "top",
            horizontal:
              "center",
          }}
        >
          <Alert
            severity={
              snackbar.severity
            }
            variant="filled"
            sx={{
              width: "100%",
              borderRadius:
                "12px",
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
// STYLES
// =========================

const styles = {
  container: {
    minHeight: "100vh",
      mt:-10,

    background:
      "linear-gradient(to bottom, #ffffff, #f4f7fb)",

    display: "flex",

    justifyContent:
      "center",

    alignItems: "center",
    marginBottom:"30px",

    padding: {
      xs: "20px",
      sm: "40px",
    },
  },

  card: {
    width: "100%",

    maxWidth: "700px",

    borderRadius: "30px",

    padding: {
      xs: "25px",
      sm: "40px",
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

  mainIcon: {
    fontSize: "70px",

    color: "#1976d2",

    marginBottom: "10px",
  },

  heading: {
    fontWeight: 800,

    textAlign: "center",
  },

  subText: {
    color: "#666",

    textAlign: "center",

    marginTop: "10px",
  },

  statCard: {
    flex: 1,

    borderRadius: "20px",

    textAlign: "center",

    boxShadow:
      "0px 4px 20px rgba(0,0,0,0.05)",
  },

  statIcon: {
    fontSize: "40px",

    color: "#1976d2",

    marginBottom: "10px",
  },

  statTitle: {
    fontWeight: 700,

    color: "#444",
  },

  statValue: {
    marginTop: "5px",

    fontWeight: 800,

    fontSize: "18px",
  },

  infoBox: {
    background: "#f8fafc",

    borderRadius: "18px",

    padding: "20px",

    display: "flex",

    flexDirection: "column",

    gap: "15px",
  },

  backupTitle: {
    fontWeight: 700,
  },

  backupUrl: {
    color: "#1976d2",

    wordBreak:
      "break-word",

    fontSize: "13px",
  },

  noBackup: {
    textAlign: "center",

    color: "#777",

    fontWeight: 700,
  },

  primaryBtn: {
    padding: "14px",

    borderRadius: "14px",

    textTransform: "none",

    fontWeight: 700,
  },

  outlineBtn: {
    padding: "14px",

    borderRadius: "14px",

    textTransform: "none",

    fontWeight: 700,
  },

  deleteBtn: {
    padding: "14px",

    borderRadius: "14px",

    textTransform: "none",

    fontWeight: 700,
  },
};

export default Backup;