import React, { useState, useEffect } from 'react';
import { LoginScreen } from './components/auth/LoginScreen';
import { MainApp } from './components/main/MainApp';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { DeviceProvider } from './contexts/DeviceContext';
import { ChatProvider } from './contexts/ChatContext';

function AppContent() {
  const { user } = useAuth();

  useEffect(() => {
    const handleBeforeUnload = () => {
      localStorage.removeItem('proxichat_user');
    };

    window.addEventListener('beforeunload', handleBeforeUnload);
    return () => window.removeEventListener('beforeunload', handleBeforeUnload);
  }, []);

  if (!user) {
    return <LoginScreen />;
  }

  return <MainApp />;
}

function App() {
  return (
    <AuthProvider>
      <DeviceProvider>
        <ChatProvider>
          <div className="h-screen bg-gray-900 text-white overflow-hidden">
            <AppContent />
          </div>
        </ChatProvider>
      </DeviceProvider>
    </AuthProvider>
  );
}

export default App;