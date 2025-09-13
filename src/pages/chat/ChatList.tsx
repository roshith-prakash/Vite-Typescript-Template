import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";

interface Chat {
  id: string;
  user1Id: string;
  user2Id: string;
}

interface Props {
  currentUserId: string;
  onSelectChat: (chatId: string) => void;
}

export default function ChatList({ currentUserId, onSelectChat }: Props) {
  const [chats, setChats] = useState<Chat[]>([]);

  useEffect(() => {
    async function fetchChats() {
      const res = await fetch(`/api/chats/${currentUserId}`);
      const data = await res.json();
      setChats(data);
    }
    fetchChats();
  }, [currentUserId]);

  return (
    <div className="p-4 space-y-2">
      <h2 className="text-xl font-semibold mb-4">Chats</h2>
      {chats.map((chat) => {
        const otherUserId =
          chat.user1Id === currentUserId ? chat.user2Id : chat.user1Id;
        return (
          <Button
            key={chat.id}
            onClick={() => onSelectChat(chat.id)}
            className="w-full justify-start"
          >
            Chat with {otherUserId}
          </Button>
        );
      })}
    </div>
  );
}
