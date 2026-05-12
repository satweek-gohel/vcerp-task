import { useState } from "react";

function TaskForm({ onAdd }) {
  const [name, setName] = useState("");
  const [status, setStatus] = useState("Pending");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name.trim()) {
      setError("Please enter a task name");
      return;
    }
    setBusy(true);
    setError("");
    await onAdd(name.trim(), status);
    setName("");
    setStatus("Pending");
    setBusy(false);
  };

  return (
    <div className="bg-card border border-white/5 rounded-2xl p-7 shadow-card">
      <h2 className="text-base font-semibold text-[#e8eaf0] mb-5">Add New Task</h2>
      <form onSubmit={handleSubmit} className="flex flex-wrap items-end gap-4 sm:flex-col sm:items-stretch">
        <div className="flex flex-col gap-2 flex-1 min-w-[200px]">
          <label className="text-xs font-semibold text-[#7c839a] uppercase tracking-wider">Task Name</label>
          <input
            type="text"
            className={`h-[46px] bg-bg border rounded-lg px-4 text-[#e8eaf0] text-sm outline-none transition-all ${
              error 
                ? "border-danger shadow-[0_0_0_3px_rgba(244,113,113,0.1)]" 
                : "border-white/5 focus:border-purple focus:shadow-[0_0_0_3px_rgba(124,111,247,0.15)] placeholder-[#555c75]"
            }`}
            placeholder="What needs to be done?"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              if (error) setError("");
            }}
          />
          {error && <span className="text-xs text-danger">{error}</span>}
        </div>

        <div className="flex flex-col gap-2 flex-1 min-w-[200px]">
          <label className="text-xs font-semibold text-[#7c839a] uppercase tracking-wider">Status</label>
          <div className="flex bg-bg border border-white/5 rounded-lg overflow-hidden h-[46px]">
            <button
              type="button"
              className={`flex-1 bg-transparent border-none font-medium text-[13px] px-3.5 transition-all cursor-pointer ${
                status === "Pending" 
                  ? "bg-amber-soft text-amber-task" 
                  : "text-[#7c839a] hover:text-[#e8eaf0] hover:bg-white/5"
              }`}
              onClick={() => setStatus("Pending")}
            >
              Pending
            </button>
            <button
              type="button"
              className={`flex-1 bg-transparent border-none font-medium text-[13px] px-3.5 transition-all cursor-pointer ${
                status === "Completed" 
                  ? "bg-emerald-soft text-emerald-task" 
                  : "text-[#7c839a] hover:text-[#e8eaf0] hover:bg-white/5"
              }`}
              onClick={() => setStatus("Completed")}
            >
              Completed
            </button>
          </div>
        </div>

        <button 
          type="submit" 
          className="h-[46px] px-6 bg-gradient-to-br from-purple to-purple-light text-white rounded-lg text-sm font-semibold cursor-pointer transition-all shadow-purple-sm hover:opacity-90 hover:-translate-y-[1px] hover:shadow-purple disabled:opacity-60 disabled:cursor-not-allowed disabled:transform-none flex items-center justify-center sm:w-full"
          disabled={busy}
        >
          {busy ? (
            <span className="flex items-center gap-2">
              <span className="mini-spinner" />
              Adding...
            </span>
          ) : (
            <span className="flex items-center gap-2">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <line x1="12" y1="5" x2="12" y2="19" />
                <line x1="5" y1="12" x2="19" y2="12" />
              </svg>
              Add Task
            </span>
          )}
        </button>
      </form>
    </div>
  );
}

export default TaskForm;
