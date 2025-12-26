import { useTodo } from "../context/TodoContext";
import { cn } from "../lib/utils";

export const FilterBar = () => {
  const { filter, setFilter, stats } = useTodo();

  const filters = [
    { id: "all", label: "All", count: stats.total },
    { id: "active", label: "Active", count: stats.active },
    { id: "completed", label: "Completed", count: stats.completed },
  ];

  return (
    <div className="flex items-center justify-center gap-1 mb-6 p-1.5 bg-gray-100 rounded-full w-fit mx-auto">
      {filters.map((f) => (
        <button
          key={f.id}
          onClick={() => setFilter(f.id)}
          className={cn(
            "px-5 py-2 rounded-full text-sm font-medium transition-all duration-200 relative",
            filter === f.id
              ? "bg-white text-gray-900 shadow-sm font-semibold"
              : "text-gray-600 hover:text-gray-900"
          )}
        >
          {f.label} <span className={cn("ml-1.5 text-xs", filter === f.id ? "opacity-70" : "opacity-50")}>({f.count})</span>
        </button>
      ))}
    </div>
  );
};
