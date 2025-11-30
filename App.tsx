import React, { useState } from 'react';
import LandingPage from './components/LandingPage';
import ChatInterface from './components/ChatInterface';

function App() {
  const [view, setView] = useState<'landing' | 'chat'>('landing');
  const [initialMessage, setInitialMessage] = useState('');

  const handleStartChat = (message: string) => {
    setInitialMessage(message);
    setView('chat');
  };

  return (
    <div className="min-h-screen">
      {view === 'landing' ? (
        <LandingPage onStartChat={handleStartChat} />
      ) : (
        <ChatInterface initialMessage={initialMessage} />
      )}
    </div>
  );
}

export default App;
