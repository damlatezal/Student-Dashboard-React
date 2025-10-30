export default function StudentControls({
  filter,
  onFilterChange,
  query,
  onQueryChange,
  sortDir,
  onToggleSort,
}) {
  return (
    <div className="controls">
      <div className="filters">
        {["all", "pass", "fail"].map((f) => (
          <button
            key={f}
            className={`filter-btn ${filter === f ? "active" : ""}`}
            onClick={() => onFilterChange(f)}
          >
            {f.charAt(0).toUpperCase() + f.slice(1)}
          </button>
        ))}
      </div>
      <input
        className="input search"
        placeholder="Search by name"
        value={query}
        onChange={(e) => onQueryChange(e.target.value)}
      />
      <button className="btn sort-btn" onClick={onToggleSort}>
        Sort: {sortDir === "desc" ? "High → Low" : "Low → High"}
      </button>
    </div>
  );
}

