 
export default function FilterBar({ filter, setFilter, sort, setSort }) {
    const statuses = ["All", "Delivered", "In Transit", "Pending", "Cancelled"];
  
    return (
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        
        {/* Status Filter */}
        <div className="flex gap-2 flex-wrap">
          {statuses.map((status) => (
            <button
              key={status}
              onClick={() => setFilter(status)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition
                ${
                  filter === status
                    ? "bg-orange-500 text-white"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                }`}
            >
              {status}
            </button>
          ))}
        </div>
  
        {/* Sort */}
        <select
          value={sort}
          onChange={(e) => setSort(e.target.value)}
          className="px-3 py-2 border rounded-lg text-sm"
        >
          <option value="asc">Earliest Delivery</option>
          <option value="desc">Latest Delivery</option>
        </select>
      </div>
    );
  }
  