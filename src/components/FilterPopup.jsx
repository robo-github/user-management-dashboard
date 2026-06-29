import { useState } from "react";
import { departments } from "../utils/constants";

const FilterPopup = ({ filterParams, onFilterChange, onClose }) => {
  const [localParams, setLocalParams] = useState(filterParams);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setLocalParams((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <div className="absolute right-0 top-14 z-40 w-72 rounded-xl border border-slate-200 bg-white p-4 shadow-lg">
      <div className="mb-3 flex items-center justify-between">
        <h3 className="font-semibold text-slate-800">Advanced Filter</h3>
        <button onClick={onClose} className="text-slate-400 hover:text-slate-600">
          &times;
        </button>
      </div>

      <div className="space-y-3 mb-4">
        <div>
          <label className="mb-1 block text-sm font-medium text-slate-700">First Name</label>
          <input type="text" name="firstName" value={localParams.firstName} onChange={handleChange} className="w-full rounded-lg border border-slate-300 px-3 py-1.5 outline-none transition focus:border-blue-500 text-sm" />
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium text-slate-700">Last Name</label>
          <input type="text" name="lastName" value={localParams.lastName} onChange={handleChange} className="w-full rounded-lg border border-slate-300 px-3 py-1.5 outline-none transition focus:border-blue-500 text-sm" />
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium text-slate-700">Email</label>
          <input type="text" name="email" value={localParams.email} onChange={handleChange} className="w-full rounded-lg border border-slate-300 px-3 py-1.5 outline-none transition focus:border-blue-500 text-sm" />
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium text-slate-700">Department</label>
          <select name="department" value={localParams.department} onChange={handleChange} className="w-full rounded-lg border border-slate-300 px-3 py-1.5 outline-none transition focus:border-blue-500 text-sm bg-white">
            <option value="">All Departments</option>
            {departments.map((dept) => (
              <option key={dept} value={dept}>{dept}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="flex justify-end gap-2">
        <button
          onClick={() => {
            const empty = { firstName: "", lastName: "", email: "", department: "" };
            setLocalParams(empty);
            onFilterChange(empty);
            onClose();
          }}
          className="rounded-lg px-3 py-1.5 text-sm font-medium text-slate-600 hover:bg-slate-100 transition"
        >
          Clear
        </button>
        <button
          onClick={() => {
            onFilterChange(localParams);
            onClose();
          }}
          className="rounded-lg bg-blue-600 px-3 py-1.5 text-sm font-medium text-white hover:bg-blue-700 transition"
        >
          Apply
        </button>
      </div>
    </div>
  );
};

export default FilterPopup;
