import { useTaskContext } from "../context/TaskContext";
import TaskItem from "./TaskItem";
import EmptyState from "./EmptyState";

function TaskList() {
  const { filteredTasks } = useTaskContext();

  if (filteredTasks.length === 0) {
    return <EmptyState />;
  }

  return (
    <ul className="task-list">
      {filteredTasks.map((task) => (
        <TaskItem key={task.id} task={task} />
      ))}
    </ul>
  );
}

export default TaskList;
