import { FiSearch } from "react-icons/fi";

const SearchBar = ({ searchTerm, onSearch, sortBy, onSortChange }) => {
  return (
    <div className="mb-6 flex flex-col gap-4 rounded-xl bg-white p-5 shadow-md md:flex-row md:items-center md:justify-between">
      <div className="relative w-full md:max-w-md">
        <FiSearch className="absolute top-1/2 left-3 -translate-y-1/2 text-slate-400" />

        <input
          type="text"
          placeholder="Search by name or email..."
          value={searchTerm}
          onChange={(e) => onSearch(e.target.value)}
          className="w-full rounded-lg border border-slate-300 py-2.5 pr-4 pl-10 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
        />
      </div>

      <select
        value={sortBy}
        onChange={(e) => onSortChange(e.target.value)}
        className="rounded-lg border border-slate-300 px-4 py-2.5 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
      >
        <option value="">Sort By</option>
        <option value="firstName">First Name</option>
        <option value="lastName">Last Name</option>
        <option value="email">Email</option>
        <option value="department">Department</option>
      </select>
    </div>
  );
};

export default SearchBar;
