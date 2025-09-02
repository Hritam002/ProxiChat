import React, { useState } from 'react';
import { Sidebar } from './Sidebar';
import { ChatsTab } from './tabs/ChatsTab';
import { ProfileTab } from './tabs/ProfileTab';
import { SettingsTab } from './tabs/SettingsTab';
import { ChatWindow } from './chat/ChatWindow';
import { DiscoveryModal } from './discovery/DiscoveryModal';
import { useChat } from '../../contexts/ChatContext';

type Tab = 'chats' | 'profile' | 'settings';

export function MainApp() {
  const [activeTab, setActiveTab] = useState<Tab>('chats');
  const [showDiscovery, setShowDiscovery] = useState(false);
  const { activeChats, closeChat } = useChat();

  const renderActiveTab = () => {
    switch (activeTab) {
      case 'chats':
        return <ChatsTab onDiscover={() => setShowDiscovery(true)} />;
      case 'profile':
        return <ProfileTab />;
      case 'settings':
        return <SettingsTab />;
      default:
        return <ChatsTab onDiscover={() => setShowDiscovery(true)} />;
    }
  };

  return (
    <div className="flex h-screen bg-gray-900">
      <Sidebar activeTab={activeTab} onTabChange={setActiveTab} />
      
      <div className="flex-1 flex">
        <div className="w-80 bg-gray-800 border-r border-gray-700">
          {renderActiveTab()}
        </div>
        
        <div className="flex-1 flex">
          {activeChats.map((chatUserId, index) => (
            <div
              key={chatUserId}
              className="flex-1 min-w-96 border-r border-gray-700 last:border-r-0"
              style={{ maxWidth: activeChats.length > 1 ? '50%' : '100%' }}
            >
              <ChatWindow
                userId={chatUserId}
                onClose={() => closeChat(chatUserId)}
              />
            </div>
          ))}
          
          {activeChats.length === 0 && (
            <div className="flex-1 flex items-center justify-center text-gray-500">
              <div className="text-center">
                <div className="text-6xl mb-4">💬</div>
                <p className="text-lg">Select a chat to start messaging</p>
              </div>
            </div>
          )}
        </div>
      </div>

      {showDiscovery && (
        <DiscoveryModal onClose={() => setShowDiscovery(false)} />
      )}
    </div>
  );
}