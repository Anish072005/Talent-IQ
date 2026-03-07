const JUDGE0_URL = import.meta.env.DEV 
  ? "/judge0" 
  : "https://ce.judge0.com";

export const LANGUAGE_VERSIONS = {
  javascript: { id: 63,  label: "JavaScript" },
  python:     { id: 71,  label: "Python 3" },
  java:       { id: 62,  label: "Java" },
  cpp:        { id: 54,  label: "C++" },
  c:          { id: 50,  label: "C" },
  typescript: { id: 74,  label: "TypeScript" },
  go:         { id: 60,  label: "Go" },
  rust:       { id: 73,  label: "Rust" },
  ruby:       { id: 72,  label: "Ruby" },
  csharp:     { id: 51,  label: "C#" },
  kotlin:     { id: 78,  label: "Kotlin" },
  php:        { id: 68,  label: "PHP" },
};

export async function executeCode(language, code, stdin = "") {
  try {
    const langConfig = LANGUAGE_VERSIONS[language];
    if (!langConfig) {
      return { success: false, error: `Unsupported language: "${language}"` };
    }

    const response = await fetch(
      `${JUDGE0_URL}/submissions?base64_encoded=false&wait=true`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          language_id: langConfig.id,
          source_code: code,
          stdin: stdin,
        }),
      }
    );

    if (!response.ok) {
      return { success: false, error: `API error: ${response.status}` };
    }

    const result = await response.json();
    const statusId = result.status?.id;
    const stdout = result.stdout?.trim() || "";
    const stderr = result.stderr?.trim() || "";
    const compileOutput = result.compile_output?.trim() || "";

    if (statusId === 6) return { success: false, error: compileOutput || "Compilation Error" };
    if (statusId === 5) return { success: false, error: "Time Limit Exceeded" };
    if (statusId >= 7) return { success: false, error: stderr || "Runtime Error" };
    if (stderr)        return { success: false, output: stdout, error: stderr };

    return {
      success: true,
      output: stdout || "✓ Ran successfully (no output)",
    };

  } catch (error) {
    return { success: false, error: `Network error: ${error.message}` };
  }
}