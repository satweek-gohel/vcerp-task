function FilterBar({ active, onChange, counts }) {
  const options = [
    { label: "All", count: counts.all },
    { label: "Pending", count: counts.pending },
    { label: "Completed", count: counts.completed },
  ];

  return (
    <div className="flex items-center gap-3.5 bg-card border border-white/5 rounded-2xl py-3.5 px-5">
      <span className="text-xs font-semibold text-[#555c75] uppercase tracking-wider whitespace-nowrap">Show:</span>
      <div className="flex gap-1.5 flex-wrap">
        {options.map((opt) => (
          <button
            key={opt.label}
            className={`flex items-center gap-1.5 bg-transparent border rounded-full py-1.5 px-4 font-medium text-[13px] cursor-pointer transition-all ${
              active === opt.label 
                ? "bg-purple-soft border-purple/40 text-purple-light" 
                : "border-white/5 text-[#7c839a] hover:border-white/10 hover:text-[#e8eaf0]"
            }`}
            onClick={() => onChange(opt.label)}
          >
            {opt.label}
            <span className={`rounded-full py-[1px] px-[7px] text-[11px] font-semibold ${
              active === opt.label ? "bg-purple-soft" : "bg-white/5"
            }`}>
              {opt.count}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}

export default FilterBar;
