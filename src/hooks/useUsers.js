import { useEffect, useState } from "react";
import { getUsers, createUser, updateUser, deleteUser } from "../api/userService";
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

  const addUser = async (newUser) => {
    try {
      await createUser(newUser);
      
      setUsers((prevUsers) => {
        // Calculate the next ID sequentially (11, 12, etc.)
        const maxId = prevUsers.length > 0 
          ? Math.max(...prevUsers.map((u) => u.id)) 
          : 0;
        
        const userWithSequentialId = { ...newUser, id: maxId + 1 };
        
        // Add new user to the bottom of the list
        return [...prevUsers, userWithSequentialId];
      });
    } catch (err) {
      console.error(err);
      throw new Error("Failed to add user.", { cause: err });
    }
  };

  const editUser = async (id, updatedUser) => {
    try {
      if (id <= 10) {
        await updateUser(id, updatedUser);
      }
      setUsers((prevUsers) =>
        prevUsers.map((user) => (user.id === id ? { ...updatedUser, id } : user))
      );
    } catch (err) {
      console.error(err);
      throw new Error("Failed to update user.", { cause: err });
    }
  };

  const removeUser = async (id) => {
    try {
      if (id <= 10) {
        await deleteUser(id);
      }
      setUsers((prevUsers) => prevUsers.filter((user) => user.id !== id));
    } catch (err) {
      console.error(err);
      throw new Error("Failed to delete user.", { cause: err });
    }
  };

  return {
    users,
    loading,
    error,
    addUser,
    editUser,
    removeUser,
  };
};

export default useUsers;
