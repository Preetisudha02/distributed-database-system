import React, { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "../lib/firebase";

// MUI
import {
  Box,
  Skeleton,
  Paper,
  Stack,
  Container,
} from "@mui/material";

// Icons
import StorageIcon from "@mui/icons-material/Storage";

const ProtectedRoute = ({ children }) => {
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  if (loading) {
    return (
      <Box sx={styles.container}>
        <Container maxWidth="sm" sx={styles.innerContainer}>
          <Paper elevation={0} sx={styles.card}>
            {/* Logo Skeleton */}
            <Box sx={styles.logoWrapper}>
              <Box sx={styles.logoBox}>
                <StorageIcon sx={styles.logoIcon} />
              </Box>
            </Box>

            {/* Title Skeleton */}
            <Skeleton 
              variant="text" 
              width="60%" 
              height={48} 
              sx={styles.skeletonTitle}
            />
            
            {/* Subtitle Skeleton */}
            <Skeleton 
              variant="text" 
              width="80%" 
              height={24} 
              sx={styles.skeletonSubtitle}
            />

            {/* Form Fields Skeleton */}
            <Stack spacing={3} sx={styles.formContainer}>
              {/* Email Field Skeleton */}
              <Box>
                <Skeleton 
                  variant="rounded" 
                  width="100%" 
                  height={56} 
                  sx={styles.skeletonField}
                />
              </Box>

              {/* Password Field Skeleton */}
              <Box>
                <Skeleton 
                  variant="rounded" 
                  width="100%" 
                  height={56} 
                  sx={styles.skeletonField}
                />
              </Box>

              {/* Button Skeleton */}
              <Skeleton 
                variant="rounded" 
                width="100%" 
                height={48} 
                sx={styles.skeletonButton}
              />

              {/* Divider Skeleton */}
              <Box sx={styles.dividerWrapper}>
                <Skeleton variant="text" width="30%" height={20} sx={styles.dividerSkeleton} />
              </Box>

              {/* Google Button Skeleton */}
              <Skeleton 
                variant="rounded" 
                width="100%" 
                height={48} 
                sx={styles.skeletonGoogleBtn}
              />

              {/* Footer Links Skeleton */}
              <Stack spacing={1} alignItems="center">
                <Skeleton variant="text" width="40%" height={20} />
                <Skeleton variant="text" width="50%" height={20} />
              </Stack>
            </Stack>
          </Paper>
        </Container>
      </Box>
    );
  }

  if (!user) {
    return <Navigate to="/sign-in" />;
  }

  return children;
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
  logoIcon: {
    fontSize: { xs: 40, sm: 46 },
    color: "#3B82F6",
  },
  skeletonTitle: {
    margin: "0 auto",
    backgroundColor: "#E2E8F0",
    borderRadius: "8px",
  },
  skeletonSubtitle: {
    margin: "12px auto 0",
    backgroundColor: "#E2E8F0",
    borderRadius: "8px",
  },
  formContainer: {
    marginTop: "32px",
  },
  skeletonField: {
    backgroundColor: "#F1F5F9",
    borderRadius: "16px",
  },
  skeletonButton: {
    backgroundColor: "#E2E8F0",
    borderRadius: "16px",
    marginTop: "8px",
  },
  dividerWrapper: {
    display: "flex",
    justifyContent: "center",
    my: 2,
  },
  dividerSkeleton: {
    backgroundColor: "#E2E8F0",
  },
  skeletonGoogleBtn: {
    backgroundColor: "#F1F5F9",
    borderRadius: "16px",
  },
};

export default ProtectedRoute;