import { createContext, useContext, useState, useEffect, useCallback, useMemo } from "react";
import { createTask } from "../models/task";
import { sanitize } from "../utils/sanitize";

const STORAGE_KEY = "taskforge_tasks";

const TaskContext = createContext();

/**
 * Loads tasks from localStorage.
 * Returns an empty array if no data or invalid JSON.
 */
function loadTasks() {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    if (!data) return [];
    const parsed = JSON.parse(data);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

/**
 * Saves tasks to localStorage.
 * @param {Array} tasks
 */
function saveTasks(tasks) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  } catch {
    console.error("Failed to save tasks to localStorage.");
  }
}

/**
 * TaskProvider — wraps the app and provides task state + CRUD actions.
 */
export function TaskProvider({ children }) {
  const [tasks, setTasks] = useState(loadTasks);
  const [filter, setFilter] = useState("all");

  // Persist to localStorage whenever tasks change
  useEffect(() => {
    saveTasks(tasks);
  }, [tasks]);

  // ── CRUD Operations ──

  const addTask = useCallback((rawTitle) => {
    const title = sanitize(rawTitle);
    if (!title) return false;

    const task = createTask(title);
    setTasks((prev) => [task, ...prev]);
    return true;
  }, []);

  const editTask = useCallback((id, rawTitle) => {
    const title = sanitize(rawTitle);
    if (!title) return false;

    setTasks((prev) =>
      prev.map((task) => (task.id === id ? { ...task, title } : task))
    );
    return true;
  }, []);

  const deleteTask = useCallback((id) => {
    setTasks((prev) => prev.filter((task) => task.id !== id));
  }, []);

  const toggleTask = useCallback((id) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  }, []);

  // ── Filtered Tasks ──

  const filteredTasks = useMemo(() => {
    switch (filter) {
      case "active":
        return tasks.filter((t) => !t.completed);
      case "completed":
        return tasks.filter((t) => t.completed);
      default:
        return tasks;
    }
  }, [tasks, filter]);

  // ── Counts ──

  const counts = useMemo(() => ({
    all: tasks.length,
    active: tasks.filter((t) => !t.completed).length,
    completed: tasks.filter((t) => t.completed).length,
  }), [tasks]);

  const value = useMemo(() => ({
    tasks,
    filteredTasks,
    filter,
    counts,
    setFilter,
    addTask,
    editTask,
    deleteTask,
    toggleTask,
  }), [tasks, filteredTasks, filter, counts, addTask, editTask, deleteTask, toggleTask]);

  return (
    <TaskContext.Provider value={value}>
      {children}
    </TaskContext.Provider>
  );
}

/**
 * Custom hook to consume the TaskContext.
 * Must be used within a TaskProvider.
 */
export function useTaskContext() {
  const context = useContext(TaskContext);
  if (!context) {
    throw new Error("useTaskContext must be used within a TaskProvider");
  }
  return context;
}

export default TaskContext;
