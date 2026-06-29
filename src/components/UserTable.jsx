import UserRow from "./UserRow";

// This is a clean wrapper for our HTML table. It maps over the 'users' array 
// and spits out a <UserRow /> component for every single user on the current page.
const UserTable = ({ users, onEditUser, onDeleteUser }) => {
  return (
    <div className="overflow-x-auto rounded-md bg-white shadow-sm border border-slate-200">
      <table className="min-w-full divide-y divide-slate-200">
        <thead className="bg-slate-50">
          <tr>
            <th className="px-6 py-4 text-left text-xs font-bold text-slate-500 uppercase tracking-wider">
              ID
            </th>
            <th className="px-6 py-4 text-left text-xs font-bold text-slate-500 uppercase tracking-wider">
              First Name
            </th>
            <th className="px-6 py-4 text-left text-xs font-bold text-slate-500 uppercase tracking-wider">
              Last Name
            </th>
            <th className="px-6 py-4 text-left text-xs font-bold text-slate-500 uppercase tracking-wider">
              Email
            </th>
            <th className="px-6 py-4 text-left text-xs font-bold text-slate-500 uppercase tracking-wider">
              Department
            </th>
            <th className="px-6 py-4 text-center text-xs font-bold text-slate-500 uppercase tracking-wider">
              Actions
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100 bg-white">
          {users.length > 0 ? (
            users.map((user) => <UserRow key={user.id} user={user} onEditUser={onEditUser} onDeleteUser={onDeleteUser} />)
          ) : (
            <tr>
              <td colSpan="6" className="py-12 text-center text-slate-500 text-sm">
                No users found. Try adjusting your search or filter.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default UserTable;
