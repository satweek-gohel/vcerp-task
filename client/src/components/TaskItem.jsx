import { useState } from "react";

function TaskItem({ task, onDelete, onToggle }) {
  const [removing, setRemoving] = useState(false);
  const [toggling, setToggling] = useState(false);

  const handleDelete = async () => {
    setRemoving(true);
    await onDelete(task.id);
  };

  const handleToggle = async () => {
    setToggling(true);
    await onToggle(task.id);
    setToggling(false);
  };

  const isDone = task.status === "Completed";

  return (
    <div className={`flex items-center gap-3.5 bg-card border rounded-2xl py-4 px-[18px] transition-all animate-slide-in sm:flex-wrap sm:gap-2.5 ${
      removing ? "task-removing" : ""
    } ${
      isDone ? "bg-emerald-task/5 border-emerald-task/10" : "border-white/5 hover:border-white/10 hover:shadow-[0_4px_16px_rgba(0,0,0,0.2)]"
    }`}>
      <button
        className={`w-[22px] h-[22px] rounded-md border-2 bg-transparent flex items-center justify-center cursor-pointer shrink-0 transition-all text-white ${
          isDone 
            ? "border-emerald-task bg-emerald-task shadow-green" 
            : "border-white/15 hover:border-emerald-task"
        }`}
        onClick={handleToggle}
        disabled={toggling}
        title="Toggle status"
      >
        {isDone && (
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
            <polyline points="20 6 9 17 4 12" />
          </svg>
        )}
      </button>

      <div className="flex-1 min-w-0 flex flex-col gap-1.5">
        <span className={`text-[15px] font-medium whitespace-nowrap overflow-hidden text-ellipsis transition-colors ${
          isDone ? "text-[#555c75] line-through decoration-[#555c75]" : "text-[#e8eaf0]"
        }`}>
          {task.name}
        </span>
        <div className="flex items-center gap-2.5">
          <span className={`text-[11px] font-semibold py-0.5 px-2.5 rounded-full tracking-wider border ${
            isDone 
              ? "bg-emerald-soft text-emerald-task border-emerald-task/20" 
              : "bg-amber-soft text-amber-task border-amber-task/20"
          }`}>
            {task.status}
          </span>
          <span className="text-xs text-[#555c75]">
            {new Date(task.createdAt).toLocaleDateString("en-US", {
              month: "short",
              day: "numeric",
              year: "numeric",
            })}
          </span>
        </div>
      </div>

      <div className="flex items-center gap-2 shrink-0 sm:w-full sm:justify-end">
        <button
          className={`flex items-center gap-1.5 h-8 px-3 rounded-lg border bg-transparent font-medium text-xs cursor-pointer transition-all whitespace-nowrap disabled:opacity-50 disabled:cursor-not-allowed ${
            isDone 
              ? "text-amber-task border-amber-task/20 hover:bg-amber-soft hover:border-amber-task/40" 
              : "text-emerald-task border-emerald-task/20 hover:bg-emerald-soft hover:border-emerald-task/40"
          }`}
          onClick={handleToggle}
          disabled={toggling}
          title={isDone ? "Mark as Pending" : "Mark as Completed"}
        >
          {toggling ? (
            <span className="mini-spinner !border-black/15 !border-t-current" />
          ) : isDone ? (
            <>
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M1 4v6h6" />
                <path d="M3.51 15a9 9 0 1 0 .49-4" />
              </svg>
              Reopen
            </>
          ) : (
            <>
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <polyline points="20 6 9 17 4 12" />
              </svg>
              Complete
            </>
          )}
        </button>

        <button
          className="w-8 h-8 rounded-lg border border-white/5 bg-transparent text-[#7c839a] flex items-center justify-center cursor-pointer transition-all shrink-0 hover:bg-danger-soft hover:border-danger/30 hover:text-danger disabled:opacity-40 disabled:cursor-not-allowed"
          onClick={handleDelete}
          disabled={removing}
          title="Delete task"
        >
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <polyline points="3 6 5 6 21 6" />
            <path d="M19 6l-1 14a2 2 0 01-2 2H8a2 2 0 01-2-2L5 6" />
            <path d="M10 11v6M14 11v6" />
            <path d="M9 6V4h6v2" />
          </svg>
        </button>
      </div>
    </div>
  );
}

export default TaskItem;
