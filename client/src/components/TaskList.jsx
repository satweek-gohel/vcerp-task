import TaskItem from "./TaskItem";

function TaskList({ tasks, onDelete, onToggle, filter }) {
  if (tasks.length === 0) {
    const msgs = {
      All: "No tasks yet. Add your first task above!",
      Pending: "No pending tasks. Great job!",
      Completed: "No completed tasks yet. Keep going!",
    };

    return (
      <div className="flex flex-col items-center justify-center p-16 gap-4 bg-card border border-dashed border-white/5 rounded-2xl">
        <div className="text-[#555c75] opacity-50">
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <rect x="3" y="3" width="18" height="18" rx="3" />
            <path d="M9 12h6M12 9v6" opacity="0.4" />
          </svg>
        </div>
        <p className="text-sm text-[#7c839a] text-center">{msgs[filter] || msgs["All"]}</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-2.5">
      {tasks.map((task) => (
        <TaskItem key={task.id} task={task} onDelete={onDelete} onToggle={onToggle} />
      ))}
    </div>
  );
}

export default TaskList;
