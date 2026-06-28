import { useEffect, useState } from "react";
import { getUsers } from "../api/userService";
import { departments } from "../utils/constants";

const useUsers = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadUsers = async () => {
      try {
        setLoading(true);
        setError("");

        const data = await getUsers();

        const mappedUsers = data.map((user, index) => {
          const nameParts = user.name.split(" ");

          return {
            id: user.id,
            firstName: nameParts[0] || "",
            lastName: nameParts.slice(1).join(" ") || "",
            email: user.email,
            department: departments[index % departments.length],
          };
        });

        setUsers(mappedUsers);
      } catch (err) {
        console.error(err);
        setError("Failed to fetch users. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    loadUsers();
  }, []);

  return {
    users,
    loading,
    error,
  };
};

export default useUsers;
