export async function analyzeRepository(repoUrl) {
  // Use the REAL backend endpoint
  const response = await fetch("http://localhost:5000/api/repo/analyze", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    // Backend expects 'githubUrl', not 'repoUrl'
    body: JSON.stringify({ githubUrl: repoUrl }),
  });

  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.message || "Analysis failed");
  }

  return response.json();
}
