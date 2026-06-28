import { departments } from "../utils/constants";

const FilterPopup = ({ filterDepartment, onFilterChange, onClose }) => {
  return (
    <div className="absolute right-0 top-14 z-40 w-64 rounded-xl border border-slate-200 bg-white p-4 shadow-lg">
      <div className="mb-3 flex items-center justify-between">
        <h3 className="font-semibold text-slate-800">Filter Users</h3>
        <button onClick={onClose} className="text-slate-400 hover:text-slate-600">
          &times;
        </button>
      </div>

      <div className="mb-4">
        <label className="mb-2 block text-sm font-medium text-slate-700">Department</label>
        <select
          value={filterDepartment}
          onChange={(e) => onFilterChange(e.target.value)}
          className="w-full rounded-lg border border-slate-300 px-3 py-2 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
        >
          <option value="">All Departments</option>
          {departments.map((dept) => (
            <option key={dept} value={dept}>
              {dept}
            </option>
          ))}
        </select>
      </div>

      <div className="flex justify-end gap-2">
        <button
          onClick={() => {
            onFilterChange("");
            onClose();
          }}
          className="rounded-lg px-3 py-1.5 text-sm font-medium text-slate-600 hover:bg-slate-100 transition"
        >
          Clear
        </button>
        <button
          onClick={onClose}
          className="rounded-lg bg-blue-600 px-3 py-1.5 text-sm font-medium text-white hover:bg-blue-700 transition"
        >
          Apply
        </button>
      </div>
    </div>
  );
};

export default FilterPopup;
