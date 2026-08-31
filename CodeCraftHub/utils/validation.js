// utils/validation.js
// Small, reusable helpers for validating and preparing course data.
// Keeping these separate makes the controller easier to read and lets us
// reuse the same rules for both create and update.

// The only three values the "status" field is allowed to have.
const VALID_STATUSES = ["Not Started", "In Progress", "Completed"];

/**
 * Figure out the next numeric id. IDs start at 1 and go up by 1.
 * We look at the highest existing id and add 1 so ids stay unique
 * even after some courses have been deleted.
 */
function getNextId(courses) {
  if (courses.length === 0) {
    return 1;
  }
  const maxId = Math.max(...courses.map((c) => c.id));
  return maxId + 1;
}

/**
 * Validate the fields for creating or updating a course.
 * Returns an error message string if something is wrong, or null if valid.
 *
 * @param {object} body - the request body
 * @param {boolean} isUpdate - when true, fields are optional (partial update)
 */
function validateCourse(body, isUpdate = false) {
  const { name, description, target_date, status } = body;

  // On create, all of these are required.
  if (!isUpdate) {
    if (!name) return "'name' is required";
    if (!description) return "'description' is required";
    if (!target_date) return "'target_date' is required";
    if (!status) return "'status' is required";
  }

  // If target_date is provided, it must look like YYYY-MM-DD.
  if (target_date !== undefined) {
    const datePattern = /^\d{4}-\d{2}-\d{2}$/;
    if (!datePattern.test(target_date)) {
      return "'target_date' must be in YYYY-MM-DD format";
    }
  }

  // If status is provided, it must be one of the allowed values.
  if (status !== undefined && !VALID_STATUSES.includes(status)) {
    return `'status' must be one of: ${VALID_STATUSES.join(", ")}`;
  }

  return null;
}

module.exports = { VALID_STATUSES, getNextId, validateCourse };
