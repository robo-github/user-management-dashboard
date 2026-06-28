import Header from "./components/Header";
import UserTable from "./components/UserTable";
import useUsers from "./hooks/useUsers";
import DashboardToolbar from "./components/DashboardToolbar";
import { useState } from "react";

const App = () => {
  const { users, loading, error } = useUsers();

  const [searchTerm, setSearchTerm] = useState("");
  const [sortBy, setSortBy] = useState("");
  // const [isFilterOpen, setIsFilterOpen] = useState(false);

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
        <Header />
        <DashboardToolbar
          searchTerm={searchTerm}
          onSearch={setSearchTerm}
          sortBy={sortBy}
          onSortChange={setSortBy}
        // onOpenFilter={() => setIsFilterOpen(true)}
        />
        <UserTable users={users} />
      </div>
    </main>
  );
};

export default App;
