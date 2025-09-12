import React, { useState, KeyboardEvent } from 'react';

interface Message {
  id: number;
  user: string;
  text: string;
  timestamp: string;
}

const Chatroom: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    { id: 1, user: 'User1', text: 'Hello!', timestamp: '10:30 AM' },
    { id: 2, user: 'User2', text: 'Hi there!', timestamp: '10:32 AM' },
  ]);
  const [newMessage, setNewMessage] = useState<string>('');

  const handleSendMessage = () => {
    if (newMessage.trim() === '') return;
    const newMsg: Message = {
      id: messages.length + 1,
      user: 'You',
      text: newMessage,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };
    setMessages([...messages, newMsg]);
    setNewMessage('');
  };

  const handleKeyPress = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleSendMessage();
    }
  };

  const handleCreateChatRoom = () => {
    const newChatRoomMsg: Message = {
      id: messages.length + 1,
      user: 'System',
      text: 'New chat room created!',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };
    setMessages([...messages, newChatRoomMsg]);
  };

  return (
    <div className="flex flex-col h-screen bg-gray-100">
      <header className="bg-blue-600 text-white p-4 text-center text-2xl font-bold flex justify-between items-center">
        <span>Chatroom</span>
        <button
          onClick={handleCreateChatRoom}
          className="bg-green-500 text-white px-3 py-1 rounded-lg hover:bg-green-600 text-base"
        >
          Create Chat Room
        </button>
      </header>
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex ${
              msg.user === 'You' ? 'justify-end' : msg.user === 'System' ? 'justify-center' : 'justify-start'
            }`}
          >
            <div
              className={`max-w-xs md:max-w-md p-3 rounded-lg ${
                msg.user === 'You'
                  ? 'bg-blue-500 text-white'
                  : msg.user === 'System'
                  ? 'bg-gray-300 text-gray-800'
                  : 'bg-white text-gray-800'
              }`}
            >
              <p className="font-bold">{msg.user}</p>
              <p>{msg.text}</p>
              <p className="text-xs text-gray-400 mt-1">{msg.timestamp}</p>
            </div>
          </div>
        ))}
      </div>
      <div className="p-4 bg-white border-t border-gray-200">
        <div className="flex space-x-2">
          <input
            type="text"
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Type a message..."
            className="flex-1 p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button
            onClick={handleSendMessage}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
          >
            Send
          </button>
        </div>
      </div>
    </div>
  );
};

export default Chatroom;