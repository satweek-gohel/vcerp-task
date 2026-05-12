import { useState, useEffect } from "react";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";
import FilterBar from "./components/FilterBar";
import { fetchTasks, createTask, removeTask, toggleTaskStatus } from "./services/taskService";

function App() {
  const [tasks, setTasks] = useState([]);
  const [activeFilter, setActiveFilter] = useState("All");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchTasks()
      .then((data) => {
        setTasks(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const addTask = async (name, status) => {
    const created = await createTask(name, status);
    setTasks((prev) => [...prev, created]);
  };

  const deleteTask = async (id) => {
    await removeTask(id);
    setTasks((prev) => prev.filter((t) => t.id !== id));
  };

  const toggleTask = async (id) => {
    const updated = await toggleTaskStatus(id);
    setTasks((prev) => prev.map((t) => (t.id === id ? updated : t)));
  };

  const visible = tasks.filter((t) => {
    if (activeFilter === "All") return true;
    return t.status === activeFilter;
  });

  const counts = {
    all: tasks.length,
    pending: tasks.filter((t) => t.status === "Pending").length,
    completed: tasks.filter((t) => t.status === "Completed").length,
  };

  return (
    <div className="min-h-screen flex flex-col bg-bg text-[#e8eaf0] font-inter">
      <div className="bg-gradient-to-br from-[#141829] via-[#1a1f35] to-[#12162a] border-b border-white/5 pt-10 px-6 pb-8 relative overflow-hidden">
        <div className="absolute -top-[60px] -right-[60px] w-[280px] h-[280px] hero-glow-purple pointer-events-none" />
        <div className="absolute -bottom-[80px] left-[30%] w-[200px] h-[200px] hero-glow-green pointer-events-none" />
        
        <div className="max-w-[860px] mx-auto flex items-center gap-4 mb-8 relative z-10">
          <div className="w-[60px] h-[60px] rounded-2xl bg-gradient-to-br from-purple to-purple-light flex items-center justify-center shrink-0 shadow-purple text-white">
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M9 11l3 3L22 4" />
              <path d="M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11" />
            </svg>
          </div>
          <div>
            <h1 className="text-[28px] font-bold text-white tracking-tight leading-none">Task Manager</h1>
            <p className="text-sm text-[#7c839a] mt-1">Stay organized, get things done</p>
          </div>
        </div>

        <div className="max-w-[860px] mx-auto flex gap-3 relative z-10 sm:flex-col">
          <div className="flex-1 bg-white/5 border border-white/5 rounded-2xl p-4 flex flex-col gap-1 backdrop-blur-md transition-colors hover:border-white/10">
            <span className="text-[26px] font-bold text-white leading-none">{counts.all}</span>
            <span className="text-xs text-[#7c839a] uppercase tracking-wider font-medium">Total</span>
          </div>
          <div className="flex-1 bg-emerald-soft border border-emerald-task/20 rounded-2xl p-4 flex flex-col gap-1 backdrop-blur-md transition-colors hover:border-emerald-task/30">
            <span className="text-[26px] font-bold text-white leading-none">{counts.completed}</span>
            <span className="text-xs text-[#7c839a] uppercase tracking-wider font-medium">Done</span>
          </div>
          <div className="flex-1 bg-amber-soft border border-amber-task/20 rounded-2xl p-4 flex flex-col gap-1 backdrop-blur-md transition-colors hover:border-amber-task/30">
            <span className="text-[26px] font-bold text-white leading-none">{counts.pending}</span>
            <span className="text-xs text-[#7c839a] uppercase tracking-wider font-medium">Pending</span>
          </div>
        </div>
      </div>

      <div className="max-w-[860px] mx-auto w-full px-6 py-8 flex flex-col gap-5 flex-1">
        <TaskForm onAdd={addTask} />
        <FilterBar active={activeFilter} onChange={setActiveFilter} counts={counts} />
        {loading ? (
          <div className="flex flex-col items-center justify-center p-16 gap-3 text-[#7c839a] text-sm">
            <div className="spinner" />
            <p>Loading tasks...</p>
          </div>
        ) : (
          <TaskList tasks={visible} onDelete={deleteTask} onToggle={toggleTask} filter={activeFilter} />
        )}
      </div>
    </div>
  );
}

export default App;
