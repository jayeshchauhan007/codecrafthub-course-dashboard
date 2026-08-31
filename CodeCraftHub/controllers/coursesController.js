// controllers/coursesController.js
// The "controller" layer. Each function here handles one endpoint:
// it reads the request, uses the data layer + validation helpers,
// and sends back a response. Keeping this logic out of the routes file
// makes both files easier to read and test.

const { readCourses, writeCourses } = require("../data/store");
const { getNextId, validateCourse } = require("../utils/validation");

// POST /api/courses -> add a new course
function createCourse(req, res) {
  // Step 1: validate the incoming data.
  const errorMessage = validateCourse(req.body, false);
  if (errorMessage) {
    return res.status(400).json({ error: errorMessage });
  }

  try {
    // Step 2: read current courses, build the new one, and save.
    const courses = readCourses();

    const newCourse = {
      id: getNextId(courses),
      name: req.body.name,
      description: req.body.description,
      target_date: req.body.target_date,
      status: req.body.status,
      created_at: new Date().toISOString(),
    };

    courses.push(newCourse);
    writeCourses(courses);

    // 201 means "Created".
    res.status(201).json(newCourse);
  } catch (err) {
    // This runs if the file couldn't be read or written.
    res.status(500).json({ error: "Failed to save course", details: err.message });
  }
}

// GET /api/courses -> get all courses
function getAllCourses(req, res) {
  try {
    const courses = readCourses();
    res.json(courses);
  } catch (err) {
    res.status(500).json({ error: "Failed to read courses", details: err.message });
  }
}

// GET /api/courses/:id -> get a specific course by id
function getCourseById(req, res) {
  try {
    const courses = readCourses();
    // req.params.id is a string, so convert it to a number to compare.
    const course = courses.find((c) => c.id === Number(req.params.id));

    if (!course) {
      return res.status(404).json({ error: "Course not found" });
    }
    res.json(course);
  } catch (err) {
    res.status(500).json({ error: "Failed to read courses", details: err.message });
  }
}

// PUT /api/courses/:id -> update an existing course
function updateCourse(req, res) {
  // Validate only the fields that were sent (partial updates allowed).
  const errorMessage = validateCourse(req.body, true);
  if (errorMessage) {
    return res.status(400).json({ error: errorMessage });
  }

  try {
    const courses = readCourses();
    const index = courses.findIndex((c) => c.id === Number(req.params.id));

    if (index === -1) {
      return res.status(404).json({ error: "Course not found" });
    }

    // Merge the incoming fields onto the existing course. Fields that
    // weren't sent stay unchanged. id and created_at are never overwritten.
    const existing = courses[index];
    const updated = {
      ...existing,
      name: req.body.name !== undefined ? req.body.name : existing.name,
      description:
        req.body.description !== undefined ? req.body.description : existing.description,
      target_date:
        req.body.target_date !== undefined ? req.body.target_date : existing.target_date,
      status: req.body.status !== undefined ? req.body.status : existing.status,
    };

    courses[index] = updated;
    writeCourses(courses);

    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: "Failed to update course", details: err.message });
  }
}

// DELETE /api/courses/:id -> delete a course
function deleteCourse(req, res) {
  try {
    const courses = readCourses();
    const index = courses.findIndex((c) => c.id === Number(req.params.id));

    if (index === -1) {
      return res.status(404).json({ error: "Course not found" });
    }

    // splice removes the item and returns an array of removed items.
    const [removed] = courses.splice(index, 1);
    writeCourses(courses);

    res.json({ message: "Course deleted", course: removed });
  } catch (err) {
    res.status(500).json({ error: "Failed to delete course", details: err.message });
  }
}

module.exports = {
  createCourse,
  getAllCourses,
  getCourseById,
  updateCourse,
  deleteCourse,
};
