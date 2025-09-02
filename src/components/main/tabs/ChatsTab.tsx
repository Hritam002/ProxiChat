import React, { useState } from 'react';
import { Search, Plus, MapPin, Bluetooth } from 'lucide-react';
import { useChat } from '../../../contexts/ChatContext';
import { useAuth } from '../../../contexts/AuthContext';
import { useDevices } from '../../../contexts/DeviceContext';
import { LocationPulse } from '../ui/LocationPulse';

interface ChatsTabProps {
  onDiscover: () => void;
}

export function ChatsTab({ onDiscover }: ChatsTabProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const { chats, openChat } = useChat();
  const { user } = useAuth();
  const { nearbyDevices } = useDevices();

  const filteredChats = chats.filter(chat =>
    chat.participants.some(p => p !== user?.id && p.includes(searchTerm.toLowerCase()))
  );

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: false
    });
  };

  const getOtherParticipant = (participants: string[]) => {
    return participants.find(p => p !== user?.id) || '';
  };

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="p-4 border-b border-gray-700">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-white">Nearby Devices</h2>
          <button
            onClick={onDiscover}
            className="bg-blue-600 hover:bg-blue-700 text-white p-2 rounded-lg transition-colors"
            title="Discover nearby devices"
          >
            <Plus className="h-5 w-5" />
          </button>
        </div>
        
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
          <input
            type="text"
            placeholder="Search devices or messages..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>

      {/* Location Status */}
      <div className="p-4 border-b border-gray-700">
        <div className="flex items-center space-x-3">
          <LocationPulse />
          <div>
            <div className="text-green-400 text-sm font-medium">Connected</div>
            <div className="text-gray-400 text-xs">📍 Offline Mode</div>
          </div>
        </div>
        <div className="text-gray-400 text-xs mt-2">
          {nearbyDevices.length} devices found
        </div>
      </div>

      {/* Device List */}
      <div className="flex-1 overflow-y-auto">
        {nearbyDevices.map((device) => (
          <div
            key={device.id}
            onClick={() => openChat(device.id)}
            className="p-4 border-b border-gray-700 hover:bg-gray-700/50 cursor-pointer transition-colors"
          >
            <div className="flex items-center space-x-3">
              <div className="relative">
                <div className="w-10 h-10 bg-gray-600 rounded-full flex items-center justify-center">
                  <Bluetooth className="h-5 w-5 text-blue-400" />
                </div>
                <div className={`absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-2 border-gray-800 ${
                  device.signal === 'strong' ? 'bg-green-500' :
                  device.signal === 'medium' ? 'bg-yellow-500' : 'bg-red-500'
                }`}></div>
              </div>
              
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <h3 className="text-white font-medium truncate">{device.username}</h3>
                  <span className="text-gray-400 text-xs">{formatTime(device.lastSeen)}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="text-gray-400 text-sm truncate">{device.device}</span>
                  <span className="text-gray-500 text-xs">• {device.distance}</span>
                  {device.connected && (
                    <span className="text-green-400 text-xs">Connected</span>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}

        {/* Chat History */}
        {filteredChats.length > 0 && (
          <div className="mt-4">
            <div className="px-4 py-2 text-xs text-gray-400 uppercase tracking-wide">
              Recent Chats
            </div>
            {filteredChats.map((chat) => {
              const otherUserId = getOtherParticipant(chat.participants);
              return (
                <div
                  key={chat.id}
                  onClick={() => openChat(otherUserId)}
                  className="p-4 border-b border-gray-700 hover:bg-gray-700/50 cursor-pointer transition-colors"
                >
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-gray-600 rounded-full flex items-center justify-center">
                      <span className="text-sm font-medium text-white">
                        {otherUserId.charAt(0).toUpperCase()}
                      </span>
                    </div>
                    
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <h3 className="text-white font-medium truncate">{otherUserId}</h3>
                        {chat.lastMessage && (
                          <span className="text-gray-400 text-xs">
                            {formatTime(chat.lastMessage.timestamp)}
                          </span>
                        )}
                      </div>
                      {chat.lastMessage && (
                        <p className="text-gray-400 text-sm truncate">
                          {chat.lastMessage.content}
                        </p>
                      )}
                    </div>
                    
                    {chat.unreadCount > 0 && (
                      <div className="bg-blue-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                        {chat.unreadCount}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}