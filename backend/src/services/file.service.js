import fs from "fs-extra";
import path from "path";

/**
 * Read content of a single file safely
 */
export const readFileContent = async (filePath) => {
  try {
    const content = await fs.readFile(filePath, "utf-8");
    return content;
  } catch (error) {
    return null; // skip unreadable files
  }
};

/**
 * Read all files and return structured data
 */
export const readAllFilesWithContent = async (files, repoPath) => {
  const result = [];

  for (const file of files) {
    const content = await readFileContent(file);

    if (content) {
      result.push({
        filePath: path.relative(repoPath, file),
        content,
      });
    }
  }

  return result;
};
