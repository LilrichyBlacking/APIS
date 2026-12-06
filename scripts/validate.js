const fs = require("node:fs");
const path = require("node:path");
const os = require("node:os");
const { spawnSync } = require("node:child_process");

const root = path.resolve(__dirname, "..");
const htmlPath = path.join(root, "index.html");
const html = fs.readFileSync(htmlPath, "utf8");
const scripts = [...html.matchAll(/<script\\b[^>]*>([\\s\\S]*?)<\\/script>/gi)];
if (scripts.length !== 1) {
  console.error("Expected exactly one inline application script.");
  process.exit(1);
}

const tempDir = fs.mkdtempSync(path.join(os.tmpdir(), "apis-check-"));
const tempFile = path.join(tempDir, "app.js");
try {
  fs.writeFileSync(tempFile, scripts[0][1], "utf8");
  const check = spawnSync(process.execPath, ["--check", tempFile], { encoding: "utf8" });
  if (check.status !== 0) {
    process.stderr.write(check.stderr || check.stdout);
    process.exit(check.status || 1);
  }
} finally {
  fs.rmSync(tempDir, { recursive: true, force: true });
}

const required = [
  "Arts", "Engineering Science", "Medical Science", "Commercial",
  "assessmentAverages", "groups.size>=3", "x.count>=3",
  "archiveId", "history.push", "function parseCSV",
  "score>mx", "maxScore"
];
const missing = required.filter((token) => !html.includes(token));
if (missing.length) {
  console.error("Missing required APIS implementation markers:", missing.join(", "));
  process.exit(1);
}
console.log("APIS validation passed: inline JavaScript syntax and core rule markers.");
