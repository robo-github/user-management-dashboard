import { ROWS_PER_PAGE_OPTIONS } from "../utils/constants";

// This component handles our page navigation math. It calculates how many total pages we have 
// based on our data size, and figures out when to disable the 'Prev' and 'Next' buttons.
const Pagination = ({
  currentPage,
  totalItems,
  rowsPerPage,
  onPageChange,
  onRowsPerPageChange,
}) => {
  const totalPages = Math.ceil(totalItems / rowsPerPage);

  if (totalItems === 0) return null;

  return (
    <div className="mb-4 flex flex-col items-center justify-between gap-2 rounded-md bg-white px-4 py-2 shadow-sm border border-slate-200 sm:flex-row">
      <div className="flex items-center gap-2 text-xs text-slate-600">
        <span>Rows per page:</span>
        <select
          value={rowsPerPage}
          onChange={(e) => onRowsPerPageChange(Number(e.target.value))}
          className="rounded-md border border-slate-300 px-1 py-0.5 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-200 text-xs"
        >
          {ROWS_PER_PAGE_OPTIONS.map((opt) => (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ))}
        </select>
      </div>

      <div className="flex items-center gap-3">
        <span className="text-xs text-slate-600">
          Page {currentPage} of {totalPages}
        </span>
        
        <div className="flex gap-1.5">
          <button
            disabled={currentPage === 1}
            onClick={() => onPageChange(currentPage - 1)}
            className="rounded-md border border-slate-300 px-2 py-1 text-xs font-medium text-slate-700 transition hover:bg-slate-50 disabled:opacity-50 disabled:hover:bg-transparent"
          >
            Prev
          </button>
          
          <button
            disabled={currentPage === totalPages}
            onClick={() => onPageChange(currentPage + 1)}
            className="rounded-md border border-slate-300 px-2 py-1 text-xs font-medium text-slate-700 transition hover:bg-slate-50 disabled:opacity-50 disabled:hover:bg-transparent"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
};

export default Pagination;
