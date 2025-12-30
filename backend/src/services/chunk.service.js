// chunk.service.js
export const prepareChunksForAI = (filesWithContent, chunkSize = 1000) => {
  const chunks = [];

  filesWithContent.forEach((file) => {
    if (!file.content) return; // skip empty files

    // 1️⃣ Clean the content
    const cleanContent = cleanCode(file.content);

    // 2️⃣ Split content into chunks
    let start = 0;
    while (start < cleanContent.length) {
      const end = start + chunkSize;
      chunks.push({
        filePath: file.path,
        content: cleanContent.slice(start, end)
      });
      start = end;
    }
  });

  return chunks;
};

// Function to clean code/text before sending to AI
const cleanCode = (text) => {
  if (!text) return "";

  return text
    .replace(/\\n/g, ' ')       // remove literal \n
    .replace(/\\t/g, ' ')       // remove tabs
    .replace(/["]/g, '')        // remove double quotes
    .replace(/[`]/g, '')        // remove backticks if unnecessary
    .replace(/\s+/g, ' ')       // collapse multiple spaces
    .trim();                     // trim leading/trailing spaces
};
