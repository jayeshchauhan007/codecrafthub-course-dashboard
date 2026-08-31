// data/store.js
// This module is the "data layer". It's the only place that touches the
// JSON file on disk. Keeping all file access here means the rest of the
// app doesn't need to know how or where courses are stored.

const fs = require("fs");
const path = require("path");

// Absolute path to our JSON "database" file. It lives at the project root
// (one level up from this /data folder). Using path.join keeps it correct
// no matter which folder you run the app from.
const DATA_FILE = path.join(__dirname, "..", "courses.json");

/**
 * Make sure courses.json exists. If it doesn't, create it with an empty
 * array so the rest of the code can always assume the file is there.
 */
function ensureDataFile() {
  if (!fs.existsSync(DATA_FILE)) {
    fs.writeFileSync(DATA_FILE, "[]");
  }
}

/**
 * Read every course from the JSON file and return them as an array.
 * Throws an error if the file can't be read or contains invalid JSON,
 * so the calling code can respond with a proper error message.
 */
function readCourses() {
  ensureDataFile();
  const raw = fs.readFileSync(DATA_FILE, "utf-8");
  // If the file is empty, treat it as an empty list.
  return raw.trim() ? JSON.parse(raw) : [];
}

/**
 * Write the full list of courses back to the JSON file.
 * The `null, 2` arguments pretty-print the JSON so the file stays readable.
 */
function writeCourses(courses) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(courses, null, 2));
}

module.exports = { ensureDataFile, readCourses, writeCourses };
