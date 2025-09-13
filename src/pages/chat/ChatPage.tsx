import { useState } from "react";
import UserList from "./UserList";
import ChatWindow from "./ChatWindow";
import { axiosInstance } from "@/utils/axiosInstance";

export default function ChatPage({ currentUserId }: { currentUserId: string }) {
  const [activeChatId, setActiveChatId] = useState<string | null>(null);

  async function handleSelectUser(receiverId: string) {
    // Create or get chat
    const res = await axiosInstance.post(`/chat/create-chat`, {
      user1Id: currentUserId,
      user2Id: receiverId,
    });
    const chat = await res.data;

    console.log(chat);
    setActiveChatId(chat.id);
  }

  return (
    <div className="grid grid-cols-3 h-[85vh]">
      <div className="border-r col-span-1 flex flex-col">
        <UserList
          currentUserId={currentUserId}
          onSelectUser={handleSelectUser}
        />
      </div>

      <div className="col-span-2 flex flex-col">
        {activeChatId ? (
          <ChatWindow chatId={activeChatId} currentUserId={currentUserId} />
        ) : (
          <div className="flex items-center justify-center h-full text-gray-500">
            Select a user to start chatting
          </div>
        )}
      </div>
    </div>
  );
}
