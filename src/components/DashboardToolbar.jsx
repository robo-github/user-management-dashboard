import { useState } from "react";
import SearchBar from "./SearchBar";
import FilterPopup from "./FilterPopup";

// This component groups all of our top-level controls (search, sort, filter) into one clean bar.
// It keeps our App.jsx from getting too cluttered with UI elements.
const DashboardToolbar = ({
  searchTerm,
  onSearch,
  sortBy,
  onSortChange,
  filterParams,
  onFilterChange,
  onClearAll,
}) => {
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const hasActiveFilters = !!(searchTerm || sortBy || Object.values(filterParams).some(Boolean));
  const hasFilterParams = Object.values(filterParams).some(Boolean);

  return (
    <section className="mb-6 rounded-md bg-white p-5 shadow-sm border border-slate-200">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <SearchBar
          searchTerm={searchTerm}
          onSearch={onSearch}
          sortBy={sortBy}
          onSortChange={onSortChange}
          onClearAll={onClearAll}
          hasFiltersActive={hasActiveFilters}
        />

        <div className="relative w-full lg:w-auto">
          <button
            onClick={() => setIsFilterOpen(!isFilterOpen)}
            className="w-full lg:w-auto rounded-md border border-slate-300 bg-white px-5 py-2.5 font-medium text-slate-700 transition hover:bg-slate-50 focus:ring-2 focus:ring-blue-100 outline-none flex items-center justify-center"
          >
            Filter {hasFilterParams && <span className="ml-2 inline-flex h-2 w-2 rounded-full bg-blue-600"></span>}
          </button>

          {isFilterOpen && (
            <FilterPopup
              filterParams={filterParams}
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
