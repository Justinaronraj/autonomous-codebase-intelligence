import simpleGit from "simple-git";
import fs from "fs-extra";
import path from "path";
import { fileURLToPath } from "url";

// Fix __dirname for ES Modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Absolute path for temporary repos folder
const TEMP_DIR = path.join(__dirname, "../../repos");

/**
 * Clone a GitHub repository to a temporary folder
 * @param {string} repoUrl - GitHub repository URL
 * @param {string} folderName - Unique folder name for this clone
 * @returns {string} Absolute path of cloned repo
 */
export const cloneRepository = async (repoUrl, folderName) => {
  try {
    // Ensure TEMP_DIR exists
    await fs.ensureDir(TEMP_DIR);

    const repoPath = path.join(TEMP_DIR, folderName);
    const git = simpleGit();

    console.log(`Cloning ${repoUrl} into ${repoPath} ...`);

    // Clone the repository
    await git.clone(repoUrl, repoPath);

    console.log("Repository cloned successfully!");
    return repoPath;
  } catch (error) {
    console.error("Error cloning repository:", error.message);
    throw new Error("Failed to clone repository. Check URL or network.");
  }
};

/**
 * Recursively get all files in a folder
 * @param {string} dirPath - Folder path
 * @param {Array} arrayOfFiles - Internal use
 * @returns {Array} List of file paths
 */
export const getAllFiles = async (dirPath, arrayOfFiles = []) => {
  try {
    const files = await fs.readdir(dirPath);

    for (const file of files) {
      const fullPath = path.join(dirPath, file);
      const stat = await fs.stat(fullPath);

      if (stat.isDirectory()) {
        await getAllFiles(fullPath, arrayOfFiles);
      } else {
        arrayOfFiles.push(fullPath);
      }
    }

    return arrayOfFiles;
  } catch (error) {
    console.error("Error reading files:", error.message);
    throw new Error("Failed to read repository files.");
  }
};
