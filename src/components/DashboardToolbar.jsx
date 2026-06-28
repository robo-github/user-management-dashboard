import { useState } from "react";
import SearchBar from "./SearchBar";
import FilterPopup from "./FilterPopup";

const DashboardToolbar = ({
  searchTerm,
  onSearch,
  sortBy,
  onSortChange,
  filterDepartment,
  onFilterChange,
  onClearAll,
}) => {
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  return (
    <section className="mb-6 rounded-xl bg-white p-5 shadow-sm border border-slate-200">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <SearchBar
          searchTerm={searchTerm}
          onSearch={onSearch}
          sortBy={sortBy}
          onSortChange={onSortChange}
          onClearAll={onClearAll}
          hasFiltersActive={!!(searchTerm || sortBy || filterDepartment)}
        />

        <div className="relative w-full lg:w-auto">
          <button
            onClick={() => setIsFilterOpen(!isFilterOpen)}
            className="w-full lg:w-auto rounded-lg border border-slate-300 bg-white px-5 py-2.5 font-medium text-slate-700 transition hover:bg-slate-50 focus:ring-2 focus:ring-blue-100 outline-none flex items-center justify-center"
          >
            Filter {filterDepartment && <span className="ml-2 inline-flex h-2 w-2 rounded-full bg-blue-600"></span>}
          </button>

          {isFilterOpen && (
            <FilterPopup
              filterDepartment={filterDepartment}
              onFilterChange={onFilterChange}
              onClose={() => setIsFilterOpen(false)}
            />
          )}
        </div>
      </div>
    </section>
  );
};

export default DashboardToolbar;
