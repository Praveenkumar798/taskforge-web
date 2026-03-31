import { useTaskContext } from "../context/TaskContext";

const FILTERS = [
  { key: "all", label: "All" },
  { key: "active", label: "Active" },
  { key: "completed", label: "Completed" },
];

function FilterBar() {
  const { filter, setFilter, counts } = useTaskContext();

  return (
    <div className="filter-bar" role="tablist" aria-label="Filter tasks">
      {FILTERS.map(({ key, label }) => (
        <button
          key={key}
          id={`filter-${key}`}
          role="tab"
          aria-selected={filter === key}
          className={`filter-bar__btn ${
            filter === key ? "filter-bar__btn--active" : ""
          }`}
          onClick={() => setFilter(key)}
        >
          {label}
          <span className="filter-bar__count">{counts[key]}</span>
        </button>
      ))}
    </div>
  );
}

export default FilterBar;
