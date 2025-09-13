import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { axiosInstance } from "@/utils/axiosInstance";

interface User {
  id: string;
  name: string;
  email: string;
}

interface Props {
  currentUserId: string;
  onSelectUser: (userId: string) => void;
}

export default function UserList({ currentUserId, onSelectUser }: Props) {
  const [users, setUsers] = useState<User[]>([]);

  useEffect(() => {
    async function fetchUsers() {
      const res = await axiosInstance.get("/users/high-eq");
      const data = res.data;

      console.log(data);
      setUsers(data);
    }
    fetchUsers();
  }, [currentUserId]);

  return (
    <div className="p-4 space-y-2">
      <h2 className="text-xl font-semibold mb-4">Available Users</h2>
      {users.map((user) => (
        <Button
          key={user.id}
          onClick={() => onSelectUser(user.id)}
          className="w-full justify-start"
        >
          {user.name}
        </Button>
      ))}
    </div>
  );
}
