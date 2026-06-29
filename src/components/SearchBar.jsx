import { FiSearch, FiX } from "react-icons/fi";

// This component provides the text input for global searching and the dropdown for sorting.
// It also has a neat 'Clear' button (the 'X') that only shows up if the user has actually searched or filtered something.
const SearchBar = ({ searchTerm, onSearch, sortBy, onSortChange, onClearAll, hasFiltersActive }) => {
  return (
    <div className="flex w-full flex-col gap-4 md:flex-row md:items-center">
      <div className="relative w-full md:max-w-md flex items-center">
        <FiSearch className="absolute left-3 text-slate-400" />
        <input
          type="text"
          placeholder="Search by name or email..."
          value={searchTerm}
          onChange={(e) => onSearch(e.target.value)}
          className="w-full rounded-md border border-slate-300 py-2.5 pr-10 pl-10 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
        />
        {hasFiltersActive && (
          <button
            onClick={onClearAll}
            className="absolute right-3 text-slate-400 hover:text-red-500 transition-colors flex items-center justify-center p-1 rounded-full hover:bg-red-50"
            title="Clear all filters and search"
          >
            <FiX />
          </button>
        )}
      </div>

      <select
        value={sortBy}
        onChange={(e) => onSortChange(e.target.value)}
        className="rounded-md border border-slate-300 px-4 py-2.5 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-200 bg-white"
      >
        <option value="">Sort By</option>
        <option value="firstName-asc">First Name (A-Z)</option>
        <option value="firstName-desc">First Name (Z-A)</option>
        <option value="lastName-asc">Last Name (A-Z)</option>
        <option value="lastName-desc">Last Name (Z-A)</option>
        <option value="email-asc">Email (A-Z)</option>
        <option value="email-desc">Email (Z-A)</option>
        <option value="department-asc">Department (A-Z)</option>
        <option value="department-desc">Department (Z-A)</option>
      </select>
    </div>
  );
};

export default SearchBar;
