import React, {
  useEffect,
  useState,
} from "react";

import {
  onAuthStateChanged,
} from "firebase/auth";

import {
  ref,
  push,
  onValue,
  remove,
  update,
} from "firebase/database";

import {
  auth,
  database,
} from "../lib/firebase";

// Layout
import Layout from "../layout/layout";

// MUI
import {
  Box,
  Paper,
  Typography,
  TextField,
  Button,
  Stack,
  IconButton,
  Snackbar,
  Alert,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Chip,
  Divider,
  Tooltip,
  MenuItem,
} from "@mui/material";

// Icons
import AddIcon from "@mui/icons-material/Add";
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";
import SaveIcon from "@mui/icons-material/Save";
import ChecklistIcon from "@mui/icons-material/Checklist";
import TableChartIcon from "@mui/icons-material/TableChart";
import StickyNote2Icon from "@mui/icons-material/StickyNote2";
import DescriptionIcon from "@mui/icons-material/Description";
import AccessTimeIcon from "@mui/icons-material/AccessTime";

const Notes = () => {
  const [title, setTitle] =
    useState("");

  const [content, setContent] =
    useState("");

  const [type, setType] =
    useState("note");

  const [notes, setNotes] =
    useState([]);

  const [editOpen, setEditOpen] =
    useState(false);

  const [editId, setEditId] =
    useState("");

  const [editData, setEditData] =
    useState({
      title: "",
      content: "",
      type: "note",
    });

  const [snackbar, setSnackbar] =
    useState({
      open: false,
      message: "",
      severity: "success",
    });

  // Snackbar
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

  // Fetch Notes
  useEffect(() => {
    const unsubscribe =
      onAuthStateChanged(
        auth,
        (user) => {
          if (user) {
            const notesRef =
              ref(
                database,
                `notes/${user.uid}`
              );

            onValue(
              notesRef,
              (
                snapshot
              ) => {
                const data =
                  snapshot.val();

                if (data) {
                  const loadedNotes =
                    Object.entries(
                      data
                    ).map(
                      ([
                        id,
                        value,
                      ]) => ({
                        id,
                        ...value,
                      })
                    );

                  setNotes(
                    loadedNotes.reverse()
                  );
                } else {
                  setNotes(
                    []
                  );
                }
              }
            );
          }
        }
      );

    return () =>
      unsubscribe();
  }, []);

  // Add Note
  const handleAddNote =
    async () => {
      if (
        title.trim() ===
          "" ||
        content.trim() ===
          ""
      ) {
        return showSnackbar(
          "Please Fill All Fields",
          "error"
        );
      }

      try {
        const user =
          auth.currentUser;

        const notesRef =
          ref(
            database,
            `notes/${user.uid}`
          );

        await push(
          notesRef,
          {
            title,
            content,
            type,

            createdAt:
              new Date().toLocaleString(),
          }
        );

        setTitle("");
        setContent("");
        setType("note");

        showSnackbar(
          "Note Added Successfully"
        );
      } catch (error) {
        showSnackbar(
          error.message,
          "error"
        );
      }
    };

  // Delete Note
  const handleDelete =
    async (id) => {
      try {
        const user =
          auth.currentUser;

        await remove(
          ref(
            database,
            `notes/${user.uid}/${id}`
          )
        );

        showSnackbar(
          "Deleted Successfully"
        );
      } catch (error) {
        showSnackbar(
          error.message,
          "error"
        );
      }
    };

  // Open Edit
  const openEditDialog = (
    item
  ) => {
    setEditId(item.id);

    setEditData({
      title: item.title,
      content:
        item.content,
      type: item.type,
    });

    setEditOpen(true);
  };

  // Save Edit
  const handleEditSave =
    async () => {
      try {
        const user =
          auth.currentUser;

        await update(
          ref(
            database,
            `notes/${user.uid}/${editId}`
          ),
          {
            ...editData,
          }
        );

        setEditOpen(false);

        showSnackbar(
          "Updated Successfully"
        );
      } catch (error) {
        showSnackbar(
          error.message,
          "error"
        );
      }
    };

  // Note Icon
  const getIcon = (
    noteType
  ) => {
    switch (
      noteType
    ) {
      case "list":
        return (
          <ChecklistIcon />
        );

      case "table":
        return (
          <TableChartIcon />
        );

      default:
        return (
          <DescriptionIcon />
        );
    }
  };

  return (
    <>
      <Layout />

      <Box sx={styles.container}>
        {/* Header */}
        <Paper
          elevation={4}
          sx={styles.headerCard}
        >
          <StickyNote2Icon
            sx={styles.mainIcon}
          />

          <Typography
            variant="h4"
            sx={styles.heading}
          >
            Smart Notes
          </Typography>

          <Typography
            sx={styles.subHeading}
          >
            Professional Notes
            System Using
            Firebase Realtime
            Database
          </Typography>
        </Paper>

        {/* Create Note */}
        <Paper
          elevation={3}
          sx={styles.createCard}
        >
          <Typography
            variant="h6"
            sx={styles.sectionTitle}
          >
            Create Note
          </Typography>

          <Stack spacing={2}>
            <TextField
              fullWidth
              label="Title"
              value={title}
              onChange={(e) =>
                setTitle(
                  e.target
                    .value
                )
              }
            />

            <TextField
              select
              label="Note Type"
              value={type}
              onChange={(e) =>
                setType(
                  e.target
                    .value
                )
              }
            >
              <MenuItem value="note">
                Simple Note
              </MenuItem>

              <MenuItem value="list">
                Checklist
              </MenuItem>

              <MenuItem value="table">
                Table Data
              </MenuItem>
            </TextField>

            <TextField
              multiline
              rows={5}
              fullWidth
              label="Write Content"
              value={content}
              onChange={(e) =>
                setContent(
                  e.target
                    .value
                )
              }
            />

            <Button
              variant="contained"
              startIcon={
                <AddIcon />
              }
              sx={styles.addBtn}
              onClick={
                handleAddNote
              }
            >
              Create Note
            </Button>
          </Stack>
        </Paper>

        {/* Notes List */}
        <Stack
          spacing={3}
          sx={{
            width: "100%",
            maxWidth:
              "900px",
          }}
        >
          {notes.map(
            (item) => (
              <Paper
                key={item.id}
                elevation={2}
                sx={
                  styles.noteCard
                }
              >
                {/* Top */}
                <Box
                  sx={
                    styles.noteTop
                  }
                >
                  <Box
                    sx={
                      styles.noteInfo
                    }
                  >
                    <Box
                      sx={
                        styles.iconBox
                      }
                    >
                      {getIcon(
                        item.type
                      )}
                    </Box>

                    <Box>
                      <Typography
                        sx={
                          styles.noteTitle
                        }
                      >
                        {
                          item.title
                        }
                      </Typography>

                      <Chip
                        size="small"
                        label={
                          item.type
                        }
                        sx={
                          styles.chip
                        }
                      />
                    </Box>
                  </Box>

                  <Stack
                    direction="row"
                    spacing={1}
                  >
                    <Tooltip title="Edit">
                      <IconButton
                        color="primary"
                        onClick={() =>
                          openEditDialog(
                            item
                          )
                        }
                      >
                        <EditIcon />
                      </IconButton>
                    </Tooltip>

                    <Tooltip title="Delete">
                      <IconButton
                        color="error"
                        onClick={() =>
                          handleDelete(
                            item.id
                          )
                        }
                      >
                        <DeleteIcon />
                      </IconButton>
                    </Tooltip>
                  </Stack>
                </Box>

                <Divider
                  sx={{
                    my: 2,
                  }}
                />

                {/* Content */}
                <Typography
                  sx={
                    styles.noteContent
                  }
                >
                  {
                    item.content
                  }
                </Typography>

                {/* Time */}
                <Box
                  sx={
                    styles.timeBox
                  }
                >
                  <AccessTimeIcon
                    sx={
                      styles.timeIcon
                    }
                  />

                  <Typography
                    sx={
                      styles.timeText
                    }
                  >
                    {
                      item.createdAt
                    }
                  </Typography>
                </Box>
              </Paper>
            )
          )}
        </Stack>

        {/* Edit Dialog */}
        <Dialog
          open={editOpen}
          onClose={() =>
            setEditOpen(
              false
            )
          }
          fullWidth
          maxWidth="sm"
        >
          <DialogTitle>
            Edit Note
          </DialogTitle>

          <DialogContent>
            <Stack
              spacing={3}
              sx={{
                mt: 2,
              }}
            >
              <TextField
                label="Title"
                value={
                  editData.title
                }
                onChange={(e) =>
                  setEditData({
                    ...editData,
                    title:
                      e.target
                        .value,
                  })
                }
              />

              <TextField
                multiline
                rows={5}
                label="Content"
                value={
                  editData.content
                }
                onChange={(e) =>
                  setEditData({
                    ...editData,
                    content:
                      e.target
                        .value,
                  })
                }
              />
            </Stack>
          </DialogContent>

          <DialogActions>
            <Button
              onClick={() =>
                setEditOpen(
                  false
                )
              }
            >
              Cancel
            </Button>

            <Button
              variant="contained"
              startIcon={
                <SaveIcon />
              }
              onClick={
                handleEditSave
              }
            >
              Save
            </Button>
          </DialogActions>
        </Dialog>

        {/* Snackbar */}
        <Snackbar
          open={
            snackbar.open
          }
          autoHideDuration={
            4000
          }
          onClose={() =>
            setSnackbar({
              ...snackbar,
              open: false,
            })
          }
        >
          <Alert
            severity={
              snackbar.severity
            }
            variant="filled"
          >
            {
              snackbar.message
            }
          </Alert>
        </Snackbar>
      </Box>
    </>
  );
};

const styles = {
  container: {
    minHeight:
      "100vh",
        mt:-10,

    background:
      "#f5f7fa00",
      marginBottom:"30px",

    padding: {
      xs: "15px",
      sm: "25px",
    },

    display: "flex",

    flexDirection:
      "column",

    alignItems:
      "center",

    gap: "25px",
  },

  headerCard: {
    width: "100%",

    maxWidth: "900px",

    padding: {
      xs: "25px",
      sm: "35px",
    },

    borderRadius: "28px",

    textAlign: "center",
  },

  mainIcon: {
    fontSize: "70px",

    color: "#1976d2",

    marginBottom: "10px",
  },

  heading: {
    fontWeight: 800,
  },

  subHeading: {
    color: "#666",

    marginTop: "10px",
  },

  createCard: {
    width: "100%",

    maxWidth: "900px",

    padding: {
      xs: "20px",
      sm: "30px",
    },

    borderRadius: "25px",
  },

  sectionTitle: {
    fontWeight: 700,

    marginBottom: "20px",
  },

  addBtn: {
    padding: "13px",

    borderRadius: "12px",

    textTransform:
      "none",

    fontWeight: 700,
  },

  noteCard: {
    padding: {
      xs: "18px",
      sm: "25px",
    },

    borderRadius: "22px",

    transition:
      "0.3s",

    "&:hover": {
      transform:
        "translateY(-3px)",
    },
  },

  noteTop: {
    display: "flex",

    justifyContent:
      "space-between",

    alignItems:
      "center",

    gap: "15px",
  },

  noteInfo: {
    display: "flex",

    alignItems:
      "center",

    gap: "15px",
  },

  iconBox: {
    width: "55px",

    height: "55px",

    borderRadius: "15px",

    background:
      "#1976d2",

    color: "#fff",

    display: "flex",

    justifyContent:
      "center",

    alignItems:
      "center",
  },

  noteTitle: {
    fontWeight: 700,

    fontSize: "1.1rem",
  },

  chip: {
    marginTop: "6px",
  },

  noteContent: {
    lineHeight: 1.9,

    color: "#444",

    whiteSpace:
      "pre-wrap",
  },

  timeBox: {
    marginTop: "20px",

    display: "flex",

    alignItems:
      "center",

    gap: "8px",
  },

  timeIcon: {
    fontSize: "17px",

    color: "#777",
  },

  timeText: {
    fontSize: "13px",

    color: "#777",
  },
};

export default Notes;