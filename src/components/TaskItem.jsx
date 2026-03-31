import { useState } from "react";
import { useTaskContext } from "../context/TaskContext";

function TaskItem({ task }) {
  const { toggleTask, editTask, deleteTask } = useTaskContext();
  const [isEditing, setIsEditing] = useState(false);
  const [editValue, setEditValue] = useState(task.title);

  const handleSave = () => {
    const success = editTask(task.id, editValue);
    if (success) {
      setIsEditing(false);
    }
  };

  const handleCancel = () => {
    setEditValue(task.title);
    setIsEditing(false);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") handleSave();
    if (e.key === "Escape") handleCancel();
  };

  return (
    <li
      className={`task-item ${task.completed ? "task-item--completed" : ""}`}
      id={`task-${task.id}`}
    >
      {/* Checkbox */}
      <label className="task-item__checkbox">
        <input
          type="checkbox"
          checked={task.completed}
          onChange={() => toggleTask(task.id)}
          aria-label={`Mark "${task.title}" as ${task.completed ? "incomplete" : "complete"}`}
        />
        <span className="task-item__checkmark" />
      </label>

      {/* Title or Edit Input */}
      {isEditing ? (
        <input
          type="text"
          className="task-item__edit-input"
          value={editValue}
          onChange={(e) => setEditValue(e.target.value)}
          onKeyDown={handleKeyDown}
          autoFocus
          maxLength={200}
        />
      ) : (
        <span className="task-item__title">{task.title}</span>
      )}

      {/* Actions */}
      <div className="task-item__actions">
        {isEditing ? (
          <>
            <button
              className="task-item__action-btn task-item__action-btn--save"
              onClick={handleSave}
              title="Save"
              aria-label="Save edit"
            >
              ✓
            </button>
            <button
              className="task-item__action-btn task-item__action-btn--cancel"
              onClick={handleCancel}
              title="Cancel"
              aria-label="Cancel edit"
            >
              ✕
            </button>
          </>
        ) : (
          <>
            <button
              className="task-item__action-btn task-item__action-btn--edit"
              onClick={() => setIsEditing(true)}
              title="Edit"
              aria-label={`Edit "${task.title}"`}
            >
              ✎
            </button>
            <button
              className="task-item__action-btn task-item__action-btn--delete"
              onClick={() => deleteTask(task.id)}
              title="Delete"
              aria-label={`Delete "${task.title}"`}
            >
              🗑
            </button>
          </>
        )}
      </div>
    </li>
  );
}

export default TaskItem;
