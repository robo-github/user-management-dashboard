import Header from "./components/Header";
import UserTable from "./components/UserTable";
import useUsers from "./hooks/useUsers";
import DashboardToolbar from "./components/DashboardToolbar";
import Pagination from "./components/Pagination";
import UserForm from "./components/UserForm";
import ConfirmDelete from "./components/ConfirmDelete";
import Toast from "./components/Toast";
import Loading from "./components/Loading";
import { useState, useMemo } from "react";
import { getPaginatedData } from "./utils/helpers";

const App = () => {
  // Bring in the users list and our CRUD (Create, Read, Update, Delete) operations from our custom hook. 
  // This keeps our App component clean by moving all the messy API logic somewhere else.
  const { users, loading, error, addUser, editUser, removeUser } = useUsers();

  // --- STATE MANAGEMENT ---
  // We use these state variables to track what the user is currently searching for, 
  // how they want to sort the table, and any advanced filter parameters they've applied in the popup.
  const [searchTerm, setSearchTerm] = useState("");
  const [sortBy, setSortBy] = useState("");
  const [filterParams, setFilterParams] = useState({
    firstName: "",
    lastName: "",
    email: "",
    department: "",
  });

  const [currentPage, setCurrentPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  // Modals need to know when to show up and what data to display.
  // 'editingUser' holds the data of the person we clicked "Edit" on, so the form can pre-fill.
  // 'deletingUser' triggers the safety confirmation popup.
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  const [deletingUser, setDeletingUser] = useState(null);
  
  // Toast State (Array to support stacked notifications)
  const [toasts, setToasts] = useState([]);

  const showToast = (message, type = "success") => {
    const id = Date.now() + Math.random();
    setToasts((prev) => [...prev, { id, message, type }]);
  };

  const removeToast = (id) => {
    setToasts((prev) => prev.filter((toast) => toast.id !== id));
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

    if (filterParams.firstName) {
      const lower = filterParams.firstName.toLowerCase();
      result = result.filter((user) => user.firstName.toLowerCase().includes(lower));
    }
    if (filterParams.lastName) {
      const lower = filterParams.lastName.toLowerCase();
      result = result.filter((user) => user.lastName.toLowerCase().includes(lower));
    }
    if (filterParams.email) {
      const lower = filterParams.email.toLowerCase();
      result = result.filter((user) => user.email.toLowerCase().includes(lower));
    }
    if (filterParams.department) {
      result = result.filter((user) => user.department === filterParams.department);
    }

    if (sortBy) {
      const [field, order] = sortBy.split("-");
      result.sort((a, b) => {
        const valA = a[field]?.toLowerCase() || "";
        const valB = b[field]?.toLowerCase() || "";
        if (valA < valB) return order === "asc" ? -1 : 1;
        if (valA > valB) return order === "asc" ? 1 : -1;
        return 0;
      });
    }

    return result;
  }, [users, searchTerm, filterParams, sortBy]);

  const paginatedUsers = useMemo(() => {
    return getPaginatedData(processedUsers, currentPage, rowsPerPage);
  }, [processedUsers, currentPage, rowsPerPage]);

  // --- HANDLERS ---
  // Whenever the user types a new search term or changes a filter, we must bump them back 
  // to page 1. Otherwise, they might be on page 5, search for "John", and see a blank page 
  // because John is actually on page 1 of the new results!
  const handleSearchChange = (term) => {
    setSearchTerm(term);
    setCurrentPage(1);
  };

  const handleFilterChange = (params) => {
    setFilterParams(params);
    setCurrentPage(1);
  };

  const handleClearAll = () => {
    setSearchTerm("");
    setSortBy("");
    setFilterParams({ firstName: "", lastName: "", email: "", department: "" });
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
    } catch {
      showToast("Failed to delete user.", "error");
    }
  };

  // This is the main funnel for saving data from our form.
  // It smartly decides whether we are creating a brand new user or updating an existing one 
  // based on whether the 'editingUser' state is currently filled with data.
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
    return <Loading />;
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
          filterParams={filterParams}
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

      <Toast toasts={toasts} onClose={removeToast} />
    </main>
  );
};

export default App;
