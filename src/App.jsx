import Header from "./components/Header";
import UserTable from "./components/UserTable";
import useUsers from "./hooks/useUsers";
import DashboardToolbar from "./components/DashboardToolbar";
import Pagination from "./components/Pagination";
import UserForm from "./components/UserForm";
import ConfirmDelete from "./components/ConfirmDelete";
import Toast from "./components/Toast";
import { useState, useMemo } from "react";
import { getPaginatedData } from "./utils/helpers";

const App = () => {
  const { users, loading, error, addUser, editUser, removeUser } = useUsers();

  const [searchTerm, setSearchTerm] = useState("");
  const [sortBy, setSortBy] = useState("");
  const [filterDepartment, setFilterDepartment] = useState("");

  const [currentPage, setCurrentPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  // Form & Delete State
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  const [deletingUser, setDeletingUser] = useState(null);
  
  // Toast State
  const [toast, setToast] = useState(null);

  const showToast = (message, type = "success") => {
    setToast({ message, type });
  };

  const processedUsers = useMemo(() => {
    let result = [...users];

    if (searchTerm) {
      const lower = searchTerm.toLowerCase();
      result = result.filter(
        (user) =>
          user.firstName.toLowerCase().includes(lower) ||
          user.lastName.toLowerCase().includes(lower) ||
          user.email.toLowerCase().includes(lower)
      );
    }

    if (filterDepartment) {
      result = result.filter((user) => user.department === filterDepartment);
    }

    if (sortBy) {
      result.sort((a, b) => {
        const valA = a[sortBy]?.toLowerCase() || "";
        const valB = b[sortBy]?.toLowerCase() || "";
        if (valA < valB) return -1;
        if (valA > valB) return 1;
        return 0;
      });
    }

    return result;
  }, [users, searchTerm, filterDepartment, sortBy]);

  const paginatedUsers = useMemo(() => {
    return getPaginatedData(processedUsers, currentPage, rowsPerPage);
  }, [processedUsers, currentPage, rowsPerPage]);

  const handleSearchChange = (term) => {
    setSearchTerm(term);
    setCurrentPage(1);
  };

  const handleFilterChange = (dept) => {
    setFilterDepartment(dept);
    setCurrentPage(1);
  };

  const handleClearAll = () => {
    setSearchTerm("");
    setSortBy("");
    setFilterDepartment("");
    setCurrentPage(1);
  };

  const handleAddClick = () => {
    setEditingUser(null);
    setIsFormOpen(true);
  };

  const handleEditClick = (user) => {
    setEditingUser(user);
    setIsFormOpen(true);
  };

  const handleDeleteClick = (user) => {
    setDeletingUser(user);
  };

  const handleConfirmDelete = async (id) => {
    try {
      await removeUser(id);
      setDeletingUser(null);
      showToast("User successfully deleted.");
    } catch (err) {
      showToast("Failed to delete user.", "error");
    }
  };

  const handleFormSubmit = async (formData) => {
    try {
      if (editingUser) {
        await editUser(editingUser.id, formData);
        showToast("User successfully updated.");
      } else {
        await addUser(formData);
        showToast("New user successfully added.");
      }
    } catch (err) {
      showToast("Operation failed.", "error");
      throw err; // re-throw to be caught by UserForm for inline error
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50">
        <div className="flex flex-col items-center gap-4">
          <div className="h-10 w-10 animate-spin rounded-full border-4 border-blue-600 border-t-transparent"></div>
          <h1 className="text-lg font-medium text-slate-600">Loading data...</h1>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50">
        <div className="rounded-xl bg-red-50 p-6 border border-red-200">
          <h1 className="text-lg font-semibold text-red-700">{error}</h1>
        </div>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <Header onAddUser={handleAddClick} />
        <DashboardToolbar
          searchTerm={searchTerm}
          onSearch={handleSearchChange}
          sortBy={sortBy}
          onSortChange={setSortBy}
          filterDepartment={filterDepartment}
          onFilterChange={handleFilterChange}
          onClearAll={handleClearAll}
        />
        <Pagination
          currentPage={currentPage}
          totalItems={processedUsers.length}
          rowsPerPage={rowsPerPage}
          onPageChange={setCurrentPage}
          onRowsPerPageChange={(rows) => {
            setRowsPerPage(rows);
            setCurrentPage(1);
          }}
        />
        <UserTable 
          users={paginatedUsers} 
          onEditUser={handleEditClick} 
          onDeleteUser={handleDeleteClick} 
        />
      </div>

      <UserForm
        isOpen={isFormOpen}
        onClose={() => setIsFormOpen(false)}
        onSubmit={handleFormSubmit}
        initialData={editingUser}
      />

      <ConfirmDelete
        isOpen={!!deletingUser}
        user={deletingUser}
        onClose={() => setDeletingUser(null)}
        onConfirm={handleConfirmDelete}
      />

      <Toast 
        message={toast?.message} 
        type={toast?.type} 
        onClose={() => setToast(null)} 
      />
    </main>
  );
};

export default App;
