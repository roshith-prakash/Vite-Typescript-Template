import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import Input from "@/components/reuseit/Input";
import { axiosInstance } from "@/utils/axiosInstance";
import { useQuery } from "@tanstack/react-query";

interface Message {
  id: string;
  chatId: string;
  senderId: string;
  message: string;
}

interface Props {
  chatId: string;
  currentUserId: string;
}

export default function ChatWindow({ chatId, currentUserId }: Props) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [newMessage, setNewMessage] = useState("");

  const { data } = useQuery({
    queryKey: ["check"],
    queryFn: () => {
      return axiosInstance.get(`/chat/chats/${chatId}/messages`);
    },
    refetchInterval: 2000,
    refetchIntervalInBackground: true,
    retry: 10,
  });

  useEffect(() => {
    console.log(data?.data);
    setMessages(data?.data);
  }, [data?.data]);

  async function handleSend() {
    if (!newMessage.trim()) return;

    const res = await axiosInstance.post(`/chat/chats/${chatId}/messages`, {
      chatId: chatId,
      senderId: currentUserId,
      message: newMessage,
    });

    const savedMessage = await res.data;
    setMessages((prev) => [...prev, savedMessage]);
    setNewMessage("");
  }

  return (
    <div className="flex flex-col h-full border rounded-lg p-4">
      <div className="flex-1 overflow-y-auto space-y-2 mb-4">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`p-2 rounded-lg max-w-xs ${
              msg.senderId === currentUserId
                ? "bg-blue-500 text-white self-end ml-auto"
                : "bg-gray-200 text-black"
            }`}
          >
            {msg.message}
          </div>
        ))}
      </div>

      <div className="flex gap-2 items-center">
        <Input
          value={newMessage}
          onChange={(e) => setNewMessage(e.target.value)}
          placeholder="Type a message..."
        />
        <Button className="mt-3" onClick={handleSend}>
          Send
        </Button>
      </div>
    </div>
  );
}
