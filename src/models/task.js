/**
 * Creates a new task object with a unique ID.
 * @param {string} title - The sanitized task title.
 * @returns {object} A task object with id, title, completed status, and timestamp.
 */
export function createTask(title) {
  return {
    id: crypto.randomUUID(),
    title,
    completed: false,
    createdAt: new Date().toISOString(),
  };
}
