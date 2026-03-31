import { useTaskContext } from "../context/TaskContext";

function EmptyState() {
  const { filter } = useTaskContext();

  const content = {
    all: {
      icon: "📝",
      title: "No tasks yet",
      description: "Add your first task above to get started!",
    },
    active: {
      icon: "🎉",
      title: "All caught up!",
      description: "You've completed all your tasks. Nice work!",
    },
    completed: {
      icon: "🚀",
      title: "Nothing completed yet",
      description: "Start checking off tasks to see them here.",
    },
  };

  const { icon, title, description } = content[filter] || content.all;

  return (
    <div className="empty-state" role="status">
      <div className="empty-state__icon">{icon}</div>
      <h2 className="empty-state__title">{title}</h2>
      <p className="empty-state__description">{description}</p>
    </div>
  );
}

export default EmptyState;
