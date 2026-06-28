import { FaUserFriends, FaPlus } from "react-icons/fa";

const Header = ({ onAddUser }) => {
  return (
    <header className="mb-8 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-600 text-white shadow-sm">
            <FaUserFriends className="text-2xl" />
          </div>
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">
            User Management
          </h1>
        </div>
        <p className="mt-3 text-sm text-slate-500 sm:text-base max-w-xl">
          Manage your organization's users efficiently with real-time search, filters, and complete CRUD operations.
        </p>
      </div>
      <button 
        onClick={onAddUser}
        className="flex w-full sm:w-auto items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-blue-700 focus:ring-4 focus:ring-blue-100 transition-all outline-none shrink-0"
      >
        <FaPlus /> Add User
      </button>
    </header>
  );
};

export default Header;
