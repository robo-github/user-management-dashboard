const UserRow = ({ user, onEditUser, onDeleteUser }) => {
  return (
    <tr className="hover:bg-slate-50 transition-colors duration-150">
      <td className="px-6 py-4 text-sm text-slate-600">{user.id}</td>
      <td className="px-6 py-4 text-sm font-semibold text-slate-800">{user.firstName}</td>
      <td className="px-6 py-4 text-sm text-slate-700">{user.lastName}</td>
      <td className="px-6 py-4 text-sm text-slate-500">{user.email}</td>
      <td className="px-6 py-4">
        <span className="inline-flex items-center rounded-md bg-blue-50 px-2.5 py-1 text-xs font-semibold text-blue-700 border border-blue-200">
          {user.department}
        </span>
      </td>
      <td className="px-6 py-4">
        <div className="flex justify-center gap-3">
          <button 
            onClick={() => onEditUser(user)}
            className="rounded-lg bg-white border border-slate-200 px-3 py-1.5 text-sm font-medium text-slate-600 hover:bg-slate-50 hover:text-blue-600 transition-colors focus:ring-2 focus:ring-blue-100 outline-none shadow-sm"
          >
            Edit
          </button>
          <button 
            onClick={() => onDeleteUser(user)}
            className="rounded-lg bg-white border border-slate-200 px-3 py-1.5 text-sm font-medium text-red-600 hover:bg-red-50 transition-colors focus:ring-2 focus:ring-red-100 outline-none shadow-sm"
          >
            Delete
          </button>
        </div>
      </td>
    </tr>
  );
};

export default UserRow;
