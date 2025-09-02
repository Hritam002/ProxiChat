import React, { useState, useRef, useEffect } from 'react';
import { X, Send, MoreHorizontal, Bluetooth } from 'lucide-react';
import { useChat } from '../../../contexts/ChatContext';
import { useAuth } from '../../../contexts/AuthContext';
import { useDevices } from '../../../contexts/DeviceContext';

interface ChatWindowProps {
  userId: string;
  onClose: () => void;
}

export function ChatWindow({ userId, onClose }: ChatWindowProps) {
  const [message, setMessage] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const { sendMessage, getChatWithUser, markAsRead } = useChat();
  const { user, users } = useAuth();
  const { nearbyDevices } = useDevices();

  const otherUser = users.find(u => u.id === userId) || nearbyDevices.find(d => d.id === userId);
  const chat = user ? getChatWithUser(userId, user.id) : undefined;

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chat?.messages]);

  useEffect(() => {
    if (chat) {
      markAsRead(chat.id);
    }
  }, [chat, markAsRead]);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (message.trim() && user) {
      sendMessage(userId, message.trim(), user.id);
      setMessage('');
    }
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: false
    });
  };

  if (!otherUser) return null;

  return (
    <div className="flex flex-col h-full bg-gray-800">
      {/* Chat Header */}
      <div className="flex items-center justify-between p-4 border-b border-gray-700 bg-gray-900/50">
        <div className="flex items-center space-x-3">
          <div className="relative">
            <div className="w-10 h-10 bg-gray-600 rounded-full flex items-center justify-center">
              <Bluetooth className="h-5 w-5 text-blue-400" />
            </div>
            {'signal' in otherUser && (
              <div className={`absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-2 border-gray-900 ${
                otherUser.signal === 'strong' ? 'bg-green-500' :
                otherUser.signal === 'medium' ? 'bg-yellow-500' : 'bg-red-500'
              }`}></div>
            )}
          </div>
          <div>
            <h3 className="text-white font-medium">{otherUser.username}</h3>
            <div className="flex items-center space-x-2 text-sm">
              <span className="text-green-400">Connected</span>
              {'distance' in otherUser && (
                <>
                  <span className="text-gray-400">•</span>
                  <span className="text-gray-400">{otherUser.distance} away</span>
                </>
              )}
            </div>
          </div>
        </div>
        
        <div className="flex items-center space-x-2">
          <button className="p-2 text-gray-400 hover:text-white hover:bg-gray-700 rounded-lg transition-colors">
            <MoreHorizontal className="h-5 w-5" />
          </button>
          <button
            onClick={onClose}
            className="p-2 text-gray-400 hover:text-white hover:bg-gray-700 rounded-lg transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/* Auto-delete notice */}
      <div className="p-3 bg-yellow-900/20 border-b border-yellow-800/30 text-yellow-400 text-sm text-center">
        ⚠️ Messages will auto-delete in 23h 47m
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {chat?.messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex ${msg.senderId === user?.id ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-xs px-4 py-2 rounded-2xl ${
                msg.senderId === user?.id
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-700 text-white'
              }`}
            >
              <p className="text-sm">{msg.content}</p>
              <div className={`text-xs mt-1 ${
                msg.senderId === user?.id ? 'text-blue-200' : 'text-gray-400'
              }`}>
                {formatTime(msg.timestamp)}
              </div>
            </div>
          </div>
        )) || (
          <div className="text-center text-gray-500 mt-8">
            <Bluetooth className="h-12 w-12 mx-auto mb-2 opacity-50" />
            <p>Start a conversation with {otherUser.username}</p>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Message Input */}
      <form onSubmit={handleSend} className="p-4 border-t border-gray-700 bg-gray-900/50">
        <div className="flex items-center space-x-3">
          <input
            type="text"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Type a message..."
            className="flex-1 px-4 py-2 bg-gray-700 border border-gray-600 rounded-full text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button
            type="submit"
            disabled={!message.trim()}
            className="bg-blue-600 hover:bg-blue-700 disabled:bg-gray-600 disabled:cursor-not-allowed text-white p-2 rounded-full transition-colors"
          >
            <Send className="h-5 w-5" />
          </button>
        </div>
      </form>
    </div>
  );
}