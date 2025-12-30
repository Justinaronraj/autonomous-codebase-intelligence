import { cloneRepository, getAllFiles } from "../services/git.service.js";
import { readAllFilesWithContent } from "../services/file.service.js";
import { prepareChunksForAI } from "../services/chunk.service.js";
import { analyzeCodeWithAI } from "../services/ai.service.js";
import fs from "fs-extra";

export const analyzeRepository = async (req, res) => {
  console.log("Received analyzeRepository request");
  const { githubUrl } = req.body;

  if (!githubUrl) {
    return res.status(400).json({ message: "GitHub URL is required" });
  }

  let repoPath = null;

  try {
    const folderName = `repo_${Date.now()}`;

    // 1️⃣ Clone repository
    repoPath = await cloneRepository(githubUrl, folderName);

    // 2️⃣ Get all files
    let files = await getAllFiles(repoPath);

    // 2a️⃣ Filter out .git and non-code files
    // Filter out .git and hidden files, keep everything else
    files = files.filter(file => {
      const lower = file.toLowerCase();
      return !lower.includes(".git") && !lower.startsWith(".");
    });


    // 3️⃣ Read file contents
    const filesWithContent = await readAllFilesWithContent(files, repoPath);

    // 4️⃣ Prepare chunks for AI
    const chunks = prepareChunksForAI(filesWithContent);

    // 🔒 Limit chunks to avoid free-tier rate limits
    const MAX_CHUNKS = 5;
    const limitedChunks = chunks.slice(0, MAX_CHUNKS);

    // 5️⃣ AI Analysis
    const aiResults = [];

    for (let i = 0; i < limitedChunks.length; i++) {
      console.log(`Analyzing chunk ${i + 1}/${limitedChunks.length}: ${limitedChunks[i].filePath}`);
      try {
        const analysis = await analyzeCodeWithAI(limitedChunks[i].content);
        aiResults.push({ chunk: i + 1, filePath: limitedChunks[i].filePath, analysis });

        // Add a small delay to respect rate limits
        await new Promise(resolve => setTimeout(resolve, 2000));
      } catch (aiError) {
        console.error(`AI failed for chunk ${i + 1}:`, aiError.message);
        aiResults.push({ chunk: i + 1, filePath: limitedChunks[i].filePath, analysis: "AI analysis failed for this chunk" });
      }
    }

    return res.status(200).json({
      message: "Repository analyzed successfully",
      totalFiles: files.length,
      readableFiles: filesWithContent.length,
      totalChunks: chunks.length,
      analyzedChunks: limitedChunks.length,
      documentation: aiResults
    });

  } catch (error) {
    console.error("Repository processing failed:", error.message);
    return res.status(500).json({ message: "Repository processing failed", error: error.message });
  } finally {
    // 6️⃣ Clean up repository
    if (repoPath) {
      try {
        await fs.remove(repoPath);
        console.log(`Cleaned up temp repo: ${repoPath}`);
      } catch (cleanupError) {
        console.error("Failed to clean up repo:", cleanupError.message);
      }
    }
  }
};
