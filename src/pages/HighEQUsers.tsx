import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { useDBUser } from "@/context/UserContext";

interface User {
  id: string;
  name?: string;
  email: string;
  photoURL?: string;
  eqScore: number;
  eqLevel: string;
  role: string;
  avgSentiment: number;
}

const HighEQUsers: React.FC = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>("");
  const navigate = useNavigate();

  useEffect(() => {
    const fetchHighEQUsers = async () => {
      try {
        const res = await axios.get<User[]>("http://localhost:4000/api/users/high-eq");
        setUsers(res.data);
      } catch (err) {
        console.error(err);
        setError("Failed to fetch high EQ users");
      } finally {
        setLoading(false);
      }
    };

    fetchHighEQUsers();
  }, []);

  const handleUserClick = async (receiverId: string) => {
    try {
      // Assuming `currentUserId` is available (logged-in user)

      const currentUserId = "demo user id"; // Replace with actual current user ID from context or auth
      
      const res = await axios.post("http://localhost:4000/api/abc/chat", {
        user: currentUserId,
        receiver: receiverId,
      });

      const chatId = res.data.id; // Chat session ID returned from backend
      // Redirect to chat page
      navigate(`/chat/${chatId}`);
    } catch (err) {
      console.error("Failed to create or get chat:", err);
    }
  };

  if (loading) return <p>Loading...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div className="p-4">
      <h2 className="text-xl font-bold mb-4">Chat With High EQ Users</h2>
      {users.length === 0 ? (
        <p>No high EQ users found.</p>
      ) : (
        <ul className="space-y-2">
          {users.map((u) => (
            <li
              key={u.id}
              className="p-2 border rounded flex items-center space-x-4 cursor-pointer hover:bg-gray-100"
              onClick={() => handleUserClick(u.id)}
            >
              {u.photoURL && (
                <img
                  src={u.photoURL}
                  alt={u.name}
                  className="w-10 h-10 rounded-full"
                />
              )}
              <div>
                <p className="font-semibold">{u.name || u.email}</p>
                <p className="text-sm text-gray-500">
                  EQ Score: {u.eqScore} ({u.eqLevel})
                </p>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default HighEQUsers;
