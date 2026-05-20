import axios from "axios";

// ===============================
// GitHub Config
// ===============================

const GITHUB_TOKEN =
  process.env.REACT_APP_GITHUB_TOKEN;

const REPO_OWNER =
  "Preetisudha02";

// Multiple Repositories
const REPOSITORIES = [
  "DDS-1",
  "DDS-2",
  "DDS-3",
  "DDS-4",
];

const BRANCH = "main";

// ===============================
// Random Repo Selector
// ===============================

const shuffleRepos = () => {
  return [...REPOSITORIES].sort(
    () => Math.random() - 0.5
  );
};

// ===============================
// Upload File To GitHub
// ===============================

export const uploadFileToGithub =
  async (
    fileName,
    base64Content
  ) => {
    const repos =
      shuffleRepos();

    // Try Upload In Random Repositories
    for (const repo of repos) {
      try {
        const url = `https://api.github.com/repos/${REPO_OWNER}/${repo}/contents/${fileName}`;

        let sha = null;

        // Check Existing File
        try {
          const existingFile =
            await axios.get(url, {
              headers: {
                Authorization: `token ${GITHUB_TOKEN}`,
              },
            });

          sha =
            existingFile.data.sha;
        } catch (error) {
          console.log(
            "New File"
          );
        }

        // Upload File
        await axios.put(
          url,
          {
            message: `Uploaded ${fileName}`,
            content:
              base64Content,
            branch: BRANCH,
            sha,
          },
          {
            headers: {
              Authorization: `token ${GITHUB_TOKEN}`,
            },
          }
        );

        // Generate Raw URL
        const rawUrl = `https://raw.githubusercontent.com/${REPO_OWNER}/${repo}/${BRANCH}/${fileName}`;

        return {
          success: true,
          repo,
          url: rawUrl,
        };
      } catch (error) {
        console.log(
          `Failed In ${repo}`
        );
      }
    }

    throw new Error(
      "All GitHub Repositories Are Full Or Failed"
    );
  };

// ===============================
// Delete File From GitHub
// ===============================

export const deleteGithubFile =
  async (
    fileName,
    repoName
  ) => {
    try {
      const url = `https://api.github.com/repos/${REPO_OWNER}/${repoName}/contents/${fileName}`;

      // Get SHA
      const file =
        await axios.get(url, {
          headers: {
            Authorization: `token ${GITHUB_TOKEN}`,
          },
        });

      const sha =
        file.data.sha;

      // Delete
      await axios.delete(url, {
        headers: {
          Authorization: `token ${GITHUB_TOKEN}`,
        },

        data: {
          message: `Deleted ${fileName}`,
          sha,
          branch: BRANCH,
        },
      });

      return true;
    } catch (error) {
      console.log(error);

      return false;
    }
  };

// ===============================
// Upload Profile Image
// ===============================

export const uploadProfileImage =
  async (file, uid) => {
    try {
      const reader =
        new FileReader();

      return new Promise(
        (resolve, reject) => {
          reader.onload =
            async () => {
              try {
                const base64 =
                  reader.result.split(
                    ","
                  )[1];

                const extension =
                  file.name.split(
                    "."
                  ).pop();

                const fileName = `profile-images/${uid}.${extension}`;

                // Upload Randomly
                const uploadResult =
                  await uploadFileToGithub(
                    fileName,
                    base64
                  );

                resolve({
                  imageUrl:
                    uploadResult.url,
                  repo:
                    uploadResult.repo,
                  fileName,
                });
              } catch (error) {
                reject(error);
              }
            };

          reader.readAsDataURL(
            file
          );
        }
      );
    } catch (error) {
      throw error;
    }
  };