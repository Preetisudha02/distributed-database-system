import axios from "axios";

const GITHUB_TOKEN =
  process.env.REACT_APP_GITHUB_TOKEN;

const OWNER =
  "Preetisudha02";

const REPOS = [
  "DDSB-1",
  "DDSB-2",
  "DDSB-3",
  "DDSB-4",
];

const BRANCH = "main";



// ==============================
// Create Backup
// ==============================

export const createBackup =
  async (
    uid,
    data
  ) => {
    const repos = [
      ...REPOS,
    ].sort(
      () => Math.random() - 0.5
    );

    for (const repo of repos) {
      try {
        const fileName = `backups/backup_${uid}.json`;

        const url = `https://api.github.com/repos/${OWNER}/${repo}/contents/${fileName}`;

        const content =
          btoa(
            JSON.stringify(
              data,
              null,
              2
            )
          );

        // Check Existing File
        let sha = null;

        try {
          const existing =
            await axios.get(
              url,
              {
                headers: {
                  Authorization: `token ${GITHUB_TOKEN}`,
                },
              }
            );

          sha =
            existing.data.sha;
        } catch (error) {}

        // Upload Backup
        await axios.put(
          url,
          {
            message:
              "DDS Backup",

            content,

            sha,

            branch:
              BRANCH,
          },
          {
            headers: {
              Authorization: `token ${GITHUB_TOKEN}`,
            },
          }
        );

        // Raw URL
        const backupUrl = `https://raw.githubusercontent.com/${OWNER}/${repo}/${BRANCH}/${fileName}`;

        return {
          success: true,
          repo,
          backupUrl,
          fileName,
        };
      } catch (error) {
        console.log(
          `${repo} Failed`
        );
      }
    }

    throw new Error(
      "All Backup Nodes Failed"
    );
  };

// ==============================
// Restore Backup
// ==============================

export const restoreBackup =
  async (
    backupUrl
  ) => {
    try {
      const response =
        await axios.get(
          backupUrl
        );

      return response.data;
    } catch (error) {
      throw error;
    }
  };

// ==============================
// Delete Backup
// ==============================

export const deleteBackup =
  async (
    repo,
    fileName
  ) => {
    try {
      const url = `https://api.github.com/repos/${OWNER}/${repo}/contents/${fileName}`;

      // Get SHA
      const file =
        await axios.get(url, {
          headers: {
            Authorization: `token ${GITHUB_TOKEN}`,
          },
        });

      const sha =
        file.data.sha;

      // Delete File
      await axios.delete(url, {
        headers: {
          Authorization: `token ${GITHUB_TOKEN}`,
        },

        data: {
          message:
            "Delete Backup",

          sha,

          branch:
            BRANCH,
        },
      });

      return true;
    } catch (error) {
      throw error;
    }
  };