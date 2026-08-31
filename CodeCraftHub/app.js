// app.js
// Entry point for CodeCraftHub. Its job is small: set up Express,
// wire in the routes, and start the server. All the real work lives in
// the routes/, controllers/, data/, and utils/ folders.
//
// Run it with:  node app.js   (or: npm start)
// The server listens on port 5000.

const express = require("express");
const path = require("path");
const coursesRouter = require("./routes/courses");
const { ensureDataFile } = require("./data/store");

const app = express();
const PORT = 5000;

// Tell Express to automatically parse JSON request bodies.
// After this, incoming JSON is available on req.body.
app.use(express.json());

// Serve the frontend UI (index.html) from the parent folder. Serving it from
// the same server means the browser makes API calls to the same origin, so we
// avoid any CORS issues without changing the HTML file.
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "..", "index.html"));
});

// Mount all course endpoints under /api/courses.
app.use("/api/courses", coursesRouter);

// Catch-all for any route we don't recognise.
app.use((req, res) => {
  res.status(404).json({ error: "Not found" });
});

// Make sure the data file exists before we start accepting requests.
ensureDataFile();

app.listen(PORT, () => {
  console.log(`CodeCraftHub running at http://localhost:${PORT}`);
});
