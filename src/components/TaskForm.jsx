import { useState } from "react";
import { useTaskContext } from "../context/TaskContext";

function TaskForm() {
  const [title, setTitle] = useState("");
  const { addTask } = useTaskContext();

  const handleSubmit = (e) => {
    e.preventDefault();
    const success = addTask(title);
    if (success) {
      setTitle("");
    }
  };

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <input
        id="task-input"
        type="text"
        className="task-form__input"
        placeholder="What needs to be done?"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        autoComplete="off"
        maxLength={200}
      />
      <button
        id="add-task-btn"
        type="submit"
        className="task-form__btn"
        disabled={!title.trim()}
      >
        Add Task
      </button>
    </form>
  );
}

export default TaskForm;
