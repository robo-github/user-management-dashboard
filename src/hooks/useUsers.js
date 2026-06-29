import { useEffect, useState } from "react";
import { getUsers, createUser, updateUser, deleteUser } from "../api/userService";
import { departments } from "../utils/constants";

// This custom hook is the brain of our data operations. It abstracts away all the API calls 
// so our UI components don't have to worry about axios or endpoints. 
// They just call these clean functions and get the data back.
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

  // Since JSONPlaceholder is a fake API, it doesn't actually save our new users to its database.
  // To make the app feel real, we have to fake the save locally. We find the highest ID in our 
  // current list, add 1 to it, and push the new user into our local React state so the UI updates instantly.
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
