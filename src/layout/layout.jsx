import React from "react";

import {
  Outlet,
  useLocation,
  useNavigate,
} from "react-router-dom";

// MUI
import {
  Box,
  BottomNavigation,
  BottomNavigationAction,
  Paper,
  AppBar,
  Toolbar,
  Typography,
  IconButton,
} from "@mui/material";

// Icons
import HomeIcon from "@mui/icons-material/Home";
import PersonIcon from "@mui/icons-material/Person";
import BackupIcon from "@mui/icons-material/Backup";
import SchoolIcon from "@mui/icons-material/School";
import StickyNote2Icon from "@mui/icons-material/StickyNote2";
import ArrowBackIosNewIcon from "@mui/icons-material/ArrowBackIosNew";

const Layout = () => {
  const navigate =
    useNavigate();

  const location =
    useLocation();

  // Dynamic Title
  const getPageTitle =
    () => {
      switch (
        location.pathname
      ) {
        case "/user-home":
          return "Home";

        case "/profile":
          return "Profile";

        case "/back-up":
          return "Back-Up";

        case "/learn-dds":
          return "Learn DDS";

        case "/notes":
          return "Notes";

        default:
          return "Distributed Database";
      }
    };

  // Back
  const handleBack = () => {
    navigate(-1);
  };

  return (
    <Box sx={styles.container}>
      {/* ========================= */}
      {/* App Bar */}
      {/* ========================= */}

      <AppBar
        position="fixed"
        elevation={1}
        sx={styles.appBar}
      >
        <Toolbar
          sx={styles.toolbar}
        >
          {location.pathname !==
            "/user-home" && (
            <IconButton
              onClick={
                handleBack
              }
              sx={
                styles.backBtn
              }
            >
              <ArrowBackIosNewIcon />
            </IconButton>
          )}

          <Typography
            variant="h6"
            sx={styles.title}
          >
            {getPageTitle()}
          </Typography>
        </Toolbar>
      </AppBar>

      {/* ========================= */}
      {/* Content */}
      {/* ========================= */}

      <Box sx={styles.content}>
        <Outlet />
      </Box>

      {/* ========================= */}
      {/* Bottom Navigation */}
      {/* ========================= */}

      <Paper
        elevation={8}
        sx={styles.bottomBar}
      >
        <BottomNavigation
          showLabels
          value={
            location.pathname
          }
          onChange={(
            event,
            value
          ) =>
            navigate(value)
          }
          sx={
            styles.navigation
          }
        >
          <BottomNavigationAction
            label="Home"
            value="/user-home"
            icon={
              <HomeIcon />
            }
          />

          <BottomNavigationAction
            label="Profile"
            value="/profile"
            icon={
              <PersonIcon />
            }
          />

          <BottomNavigationAction
            label="Backup"
            value="/back-up"
            icon={
              <BackupIcon />
            }
          />

          <BottomNavigationAction
            label="Learn"
            value="/learn-dds"
            icon={
              <SchoolIcon />
            }
          />

          <BottomNavigationAction
            label="Notes"
            value="/notes"
            icon={
              <StickyNote2Icon />
            }
          />
        </BottomNavigation>
      </Paper>
    </Box>
  );
};

const styles = {
  container: {
    backgroundColor:
      "#fff",

    display: "flex",

    flexDirection:
      "column",
  },

  // App Bar
  appBar: {
    backgroundColor:
      "#ffffff",

    color: "#111",

    borderBottom:
      "1px solid #eee",
  },

  toolbar: {
    display: "flex",

    alignItems:
      "center",

    gap: "10px",
  },

  backBtn: {
    color: "#111",
  },

  title: {
    fontWeight: 700,

    fontSize: {
      xs: "1.1rem",
      sm: "1.3rem",
    },
  },

  // Content
  content: {
    flex: 1,

    paddingTop: "70px",

    paddingBottom:
      "90px",
  },

  // Bottom Bar
  bottomBar: {
    position: "fixed",

    bottom: 0,

    left: 0,

    right: 0,

    borderTopLeftRadius:
      "20px",

    borderTopRightRadius:
      "20px",

    overflow: "hidden",

    zIndex: 9999,
  },

  navigation: {
    backgroundColor:
      "#fff",

    height: "70px",
  },
};

export default Layout;