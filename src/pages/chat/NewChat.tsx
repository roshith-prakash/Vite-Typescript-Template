import { useState } from "react";
import { Button } from "@/components/ui/button";
import Input from "@/components/reuseit/Input";

interface Props {
  currentUserId: string;
  onChatCreated: (chatId: string) => void;
}

export default function NewChat({ currentUserId, onChatCreated }: Props) {
  const [receiverId, setReceiverId] = useState("");

  async function handleCreateChat() {
    if (!receiverId.trim()) return;

    const res = await fetch(`/api/chats`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ user1Id: currentUserId, user2Id: receiverId }),
    });

    const chat = await res.json();
    onChatCreated(chat.id);
  }

  return (
    <div className="p-4 space-y-3">
      <h2 className="text-lg font-semibold">Start New Chat</h2>
      <Input
        value={receiverId}
        onChange={(e) => setReceiverId(e.target.value)}
        placeholder="Enter receiver userId"
      />
      <Button onClick={handleCreateChat}>Start Chat</Button>
    </div>
  );
}
