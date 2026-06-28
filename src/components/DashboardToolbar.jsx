import SearchBar from "./SearchBar";

const DashboardToolbar = ({
  searchTerm,
  onSearch,
  sortBy,
  onSortChange,
  onOpenFilter,
}) => {
  return (
    <section className="mb-6 rounded-xl bg-white p-5 shadow-md">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <SearchBar
          searchTerm={searchTerm}
          onSearch={onSearch}
          sortBy={sortBy}
          onSortChange={onSortChange}
        />

        <button
          onClick={onOpenFilter}
          className="rounded-lg border border-slate-300 bg-white px-5 py-2.5 font-medium text-slate-700 transition hover:bg-slate-100"
        >
          Filter
        </button>
      </div>
    </section>
  );
};

export default DashboardToolbar;
