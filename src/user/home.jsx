import React, { useEffect, useState } from "react";
import { signOut, onAuthStateChanged } from "firebase/auth";
import { ref, get } from "firebase/database";
import { auth, database } from "../lib/firebase";
import { useNavigate } from "react-router-dom";

// MUI
import {
  Box,
  Paper,
  Typography,
  Button,
  Avatar,
  Stack,
  Container,
  Card,
  CardContent,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogContentText,
  DialogActions,
  IconButton,
  CircularProgress,
  Skeleton,
} from "@mui/material";

// Icons
import LogoutIcon from "@mui/icons-material/Logout";
import StorageIcon from "@mui/icons-material/Storage";
import CloudDoneIcon from "@mui/icons-material/CloudDone";
import SecurityIcon from "@mui/icons-material/Security";
import CloseIcon from "@mui/icons-material/Close";
import DashboardIcon from "@mui/icons-material/Dashboard";

import Layout from "../layout/layout";

const UserHome = () => {
  const navigate = useNavigate();
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [logoutDialog, setLogoutDialog] = useState(false);
  const [logoutLoading, setLogoutLoading] = useState(false);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (user) {
        try {
          const userRef = ref(database, "users/" + user.uid);
          const snapshot = await get(userRef);
          if (snapshot.exists()) {
            setUserData(snapshot.val());
          } else {
            setUserData({
              uid: user.uid,
              email: user.email,
              name: user.displayName || "User",
            });
          }
        } catch (error) {
          console.error("Error fetching user data:", error);
        } finally {
          setLoading(false);
        }
      } else {
        navigate("/");
        setLoading(false);
      }
    });

    return () => unsubscribe();
  }, [navigate]);

  // Logout
  const handleLogout = async () => {
    setLogoutLoading(true);
    try {
      await signOut(auth);
      navigate("/");
    } catch (error) {
      console.error("Logout error:", error);
    } finally {
      setLogoutLoading(false);
      setLogoutDialog(false);
    }
  };

  const features = [
    {
      icon: <StorageIcon sx={styles.featureIcon} />,
      title: "Distributed Storage",
      description: "Manage distributed database systems efficiently with automatic sharding and replication.",
      color: "#3B82F6",
      bgColor: "#EFF6FF",
    },
    {
      icon: <CloudDoneIcon sx={styles.featureIcon} />,
      title: "Real-Time Sync",
      description: "Firebase realtime synchronization support across all connected devices instantly.",
      color: "#10B981",
      bgColor: "#ECFDF5",
    },
    {
      icon: <SecurityIcon sx={styles.featureIcon} />,
      title: "Secure Access",
      description: "Protected routes and authentication system with enterprise-grade security.",
      color: "#8B5CF6",
      bgColor: "#F5F3FF",
    },
  ];

  const getInitials = (name) => {
    if (!name) return "U";
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  return (
    <>
      <Layout />
      <Box sx={styles.container}>
        <Container maxWidth="lg" sx={styles.innerContainer}>
          {/* Welcome Card with Logout Button at Top Right */}
          <Paper elevation={0} sx={styles.welcomeCard}>
            <Box sx={styles.logoutButtonWrapper}>
              <Button
                variant="outlined"
                color="error"
                startIcon={<LogoutIcon />}
                onClick={() => setLogoutDialog(true)}
                sx={styles.logoutBtn}
              >
                Logout
              </Button>
            </Box>
            
            <Box sx={styles.welcomeContent}>
              <Box sx={styles.avatarSection}>
                {loading ? (
                  <Skeleton variant="circular" width={100} height={100} sx={styles.avatarSkeleton} />
                ) : (
                  <Avatar
                    src={userData?.profilePhoto}
                    sx={styles.avatar}
                  >
                    {!userData?.profilePhoto && getInitials(userData?.name)}
                  </Avatar>
                )}
                <Box sx={styles.userInfo}>
                  {loading ? (
                    <>
                      <Skeleton variant="text" width={200} height={40} />
                      <Skeleton variant="text" width={250} height={24} />
                    </>
                  ) : (
                    <>
                      <Typography variant="h4" sx={styles.welcomeHeading}>
                        Welcome back,{" "}
                        <Typography component="span" sx={styles.userName}>
                          {userData?.name || "User"}
                        </Typography>
                      </Typography>
                      <Typography sx={styles.userEmail}>{userData?.email}</Typography>
                      <Box sx={styles.userBadge}>
                        <DashboardIcon sx={styles.badgeIcon} />
                        <Typography variant="caption">Active Member</Typography>
                      </Box>
                    </>
                  )}
                </Box>
              </Box>
            </Box>
          </Paper>

          {/* Stats Section - Using Flexbox */}
          <Box sx={styles.statsContainer}>
            <Box sx={styles.statCard}>
              <Typography variant="h3" sx={styles.statNumber}>24/7</Typography>
              <Typography variant="body2" sx={styles.statLabel}>Uptime Support</Typography>
            </Box>
            <Box sx={styles.statCard}>
              <Typography variant="h3" sx={styles.statNumber}>99.9%</Typography>
              <Typography variant="body2" sx={styles.statLabel}>SLA Guarantee</Typography>
            </Box>
            <Box sx={styles.statCard}>
              <Typography variant="h3" sx={styles.statNumber}>1M+</Typography>
              <Typography variant="body2" sx={styles.statLabel}>Requests/Day</Typography>
            </Box>
            <Box sx={styles.statCard}>
              <Typography variant="h3" sx={styles.statNumber}>5ms</Typography>
              <Typography variant="body2" sx={styles.statLabel}>Avg. Latency</Typography>
            </Box>
          </Box>

          {/* Features Section */}
          <Box sx={styles.featuresHeader}>
            <Typography variant="h5" sx={styles.featuresTitle}>
              Platform Features
            </Typography>
            <Typography variant="body2" sx={styles.featuresSubtitle}>
              Everything you need to manage your distributed database
            </Typography>
          </Box>

          {/* Features Grid - Using Flexbox */}
          <Box sx={styles.featuresContainer}>
            {features.map((feature, index) => (
              <Card elevation={0} sx={styles.featureCard} key={index}>
                <CardContent sx={styles.featureCardContent}>
                  <Box sx={[styles.featureIconWrapper, { backgroundColor: feature.bgColor }]}>
                    {feature.icon}
                  </Box>
                  <Typography variant="h6" sx={styles.featureTitle}>
                    {feature.title}
                  </Typography>
                  <Typography variant="body2" sx={styles.featureDescription}>
                    {feature.description}
                  </Typography>
                </CardContent>
              </Card>
            ))}
          </Box>

          {/* Activity Section */}
          <Paper elevation={0} sx={styles.activityCard}>
            <Typography variant="h6" sx={styles.activityTitle}>
              Recent Activity
            </Typography>
            <Stack spacing={2}>
              <Box sx={styles.activityItem}>
                <Box sx={styles.activityDot} />
                <Box>
                  <Typography variant="body2" sx={styles.activityText}>
                    Logged in successfully
                  </Typography>
                  <Typography variant="caption" sx={styles.activityTime}>
                    Just now
                  </Typography>
                </Box>
              </Box>
              <Box sx={styles.activityItem}>
                <Box sx={styles.activityDot} />
                <Box>
                  <Typography variant="body2" sx={styles.activityText}>
                    Session started
                  </Typography>
                  <Typography variant="caption" sx={styles.activityTime}>
                    Today at {new Date().toLocaleTimeString()}
                  </Typography>
                </Box>
              </Box>
            </Stack>
          </Paper>
        </Container>
      </Box>

      {/* Logout Confirmation Dialog */}
      <Dialog
        open={logoutDialog}
        onClose={() => !logoutLoading && setLogoutDialog(false)}
        maxWidth="xs"
        fullWidth
        PaperProps={{
          sx: styles.dialogPaper,
        }}
      >
        <DialogTitle sx={styles.dialogTitle}>
          <Typography variant="h6" sx={styles.dialogTitleText}>
            Confirm Logout
          </Typography>
          <IconButton
            onClick={() => setLogoutDialog(false)}
            size="small"
            sx={styles.dialogCloseBtn}
            disabled={logoutLoading}
          >
            <CloseIcon fontSize="small" />
          </IconButton>
        </DialogTitle>
        <DialogContent dividers sx={styles.dialogContent}>
          <DialogContentText sx={styles.dialogMessage}>
            Are you sure you want to logout? You will need to sign in again to access your account.
          </DialogContentText>
        </DialogContent>
        <DialogActions sx={styles.dialogActions}>
          <Button
            onClick={() => setLogoutDialog(false)}
            variant="outlined"
            sx={styles.dialogCancelBtn}
            disabled={logoutLoading}
          >
            Cancel
          </Button>
          <Button
            onClick={handleLogout}
            variant="contained"
            color="error"
            sx={styles.dialogConfirmBtn}
            disabled={logoutLoading}
          >
            {logoutLoading ? <CircularProgress size={20} color="inherit" /> : "Logout"}
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
};

const styles = {
  container: {
    minHeight: "calc(100vh - 64px)",
    backgroundColor: "#FFFFFF",
    py: { xs: 3, sm: 4, md: 5 },
    mb:5,
    mt:-10
  },
  innerContainer: {
    px: { xs: 2, sm: 3 },
  },
  welcomeCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: "24px",
    padding: { xs: "24px 20px", sm: "32px 28px" },
    marginBottom: "32px",
    boxShadow: "0 1px 3px rgba(0, 0, 0, 0.05), 0 1px 2px rgba(0, 0, 0, 0.03)",
    border: "1px solid #F1F5F9",
    position: "relative",
  },
  logoutButtonWrapper: {
    display: "flex",
    justifyContent: "flex-end",
    marginBottom: "20px",
  },
  logoutBtn: {
    borderRadius: "12px",
    textTransform: "none",
    fontWeight: 600,
    padding: "8px 20px",
    borderColor: "#FEE2E2",
    color: "#DC2626",
    "&:hover": {
      borderColor: "#FECACA",
      backgroundColor: "#FEF2F2",
    },
  },
  welcomeContent: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },
  avatarSection: {
    display: "flex",
    alignItems: "center",
    gap: "24px",
    flexWrap: "wrap",
    justifyContent: "center",
  },
  avatar: {
    width: 100,
    height: 100,
    fontSize: "2.5rem",
    backgroundColor: "#3B82F6",
    boxShadow: "0 8px 20px -6px rgba(59, 130, 246, 0.3)",
  },
  avatarSkeleton: {
    width: 100,
    height: 100,
  },
  userInfo: {
    display: "flex",
    flexDirection: "column",
    gap: "4px",
    textAlign: "center",
  },
  welcomeHeading: {
    fontWeight: 600,
    fontSize: { xs: "1.5rem", sm: "1.75rem" },
    color: "#0F172A",
  },
  userName: {
    fontWeight: 700,
    color: "#3B82F6",
  },
  userEmail: {
    color: "#64748B",
    fontSize: "0.9rem",
  },
  userBadge: {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "6px",
    backgroundColor: "#EFF6FF",
    padding: "4px 12px",
    borderRadius: "20px",
    width: "fit-content",
    marginTop: "8px",
    alignSelf: "center",
  },
  badgeIcon: {
    fontSize: "14px",
    color: "#3B82F6",
  },
  statsContainer: {
    display: "flex",
    flexWrap: "wrap",
    gap: "20px",
    marginBottom: "48px",
    justifyContent: "center",
  },
  statCard: {
    flex: "1",
    minWidth: "180px",
    backgroundColor: "#FFFFFF",
    borderRadius: "20px",
    padding: "24px 20px",
    textAlign: "center",
    border: "1px solid #F1F5F9",
    transition: "transform 0.2s ease, box-shadow 0.2s ease",
    "&:hover": {
      transform: "translateY(-2px)",
      boxShadow: "0 8px 20px -6px rgba(0, 0, 0, 0.08)",
    },
  },
  statNumber: {
    fontWeight: 800,
    fontSize: { xs: "1.75rem", sm: "2rem" },
    color: "#0F172A",
    mb: 1,
  },
  statLabel: {
    color: "#64748B",
    fontWeight: 500,
  },
  featuresHeader: {
    textAlign: "center",
    mb: 4,
  },
  featuresTitle: {
    fontWeight: 700,
    fontSize: { xs: "1.5rem", sm: "1.75rem" },
    color: "#0F172A",
    mb: 1,
  },
  featuresSubtitle: {
    color: "#64748B",
  },
  featuresContainer: {
    display: "flex",
    flexWrap: "wrap",
    gap: "24px",
    marginBottom: "48px",
    justifyContent: "center",
  },
  featureCard: {
    flex: "1",
    minWidth: "280px",
    maxWidth: "350px",
    borderRadius: "20px",
    backgroundColor: "#FFFFFF",
    border: "1px solid #F1F5F9",
    transition: "all 0.3s ease",
    "&:hover": {
      transform: "translateY(-4px)",
      boxShadow: "0 12px 24px -12px rgba(0, 0, 0, 0.1)",
    },
  },
  featureCardContent: {
    padding: "28px 24px",
    textAlign: "center",
  },
  featureIconWrapper: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    width: 64,
    height: 64,
    borderRadius: "18px",
    margin: "0 auto 20px",
  },
  featureIcon: {
    fontSize: 32,
  },
  featureTitle: {
    fontWeight: 600,
    fontSize: "1.2rem",
    color: "#0F172A",
    mb: 1.5,
  },
  featureDescription: {
    color: "#64748B",
    lineHeight: 1.6,
    fontSize: "0.9rem",
  },
  activityCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: "20px",
    padding: "28px",
    border: "1px solid #F1F5F9",
  },
  activityTitle: {
    fontWeight: 600,
    color: "#0F172A",
    mb: 2,
  },
  activityItem: {
    display: "flex",
    alignItems: "center",
    gap: "14px",
    padding: "14px 0",
    borderBottom: "1px solid #F1F5F9",
    "&:last-child": {
      borderBottom: "none",
    },
  },
  activityDot: {
    width: 8,
    height: 8,
    borderRadius: "50%",
    backgroundColor: "#3B82F6",
  },
  activityText: {
    color: "#334155",
    fontWeight: 500,
  },
  activityTime: {
    color: "#94A3B8",
  },
  // Dialog styles
  dialogPaper: {
    borderRadius: "24px",
    maxWidth: "400px",
  },
  dialogTitle: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "20px 24px 16px 24px",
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
    gap: "12px",
  },
  dialogCancelBtn: {
    borderRadius: "12px",
    textTransform: "none",
    fontWeight: 600,
    padding: "8px 20px",
    borderColor: "#E2E8F0",
    color: "#475569",
    "&:hover": {
      borderColor: "#CBD5E1",
      backgroundColor: "#F8FAFC",
    },
  },
  dialogConfirmBtn: {
    borderRadius: "12px",
    textTransform: "none",
    fontWeight: 600,
    padding: "8px 20px",
    backgroundColor: "#DC2626",
    "&:hover": {
      backgroundColor: "#B91C1C",
    },
  },
};

export default UserHome;