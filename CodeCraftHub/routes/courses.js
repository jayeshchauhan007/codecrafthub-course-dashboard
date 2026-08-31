// routes/courses.js
// The "routing" layer. This file only maps HTTP methods + URLs to the
// matching controller function. No business logic lives here, which keeps
// the routes easy to scan at a glance.

const express = require("express");
const router = express.Router();
const controller = require("../controllers/coursesController");

// These paths are relative to where this router is mounted in app.js
// (which is "/api/courses"), so "/" here means "/api/courses".
router.post("/", controller.createCourse);
router.get("/", controller.getAllCourses);
router.get("/:id", controller.getCourseById);
router.put("/:id", controller.updateCourse);
router.delete("/:id", controller.deleteCourse);

module.exports = router;
