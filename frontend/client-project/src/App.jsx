import { useState } from 'react';
import { RegistrationForm } from './components/RegistrationForm';
import { LoginForm } from './components/LoginForm';

export default function App() {
  const [currentView, setCurrentView] = useState('login');

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      {currentView === 'login' ? (
        <LoginForm onSwitchToRegister={() => setCurrentView('register')} />
      ) : (
        <RegistrationForm onSwitchToLogin={() => setCurrentView('login')} />
      )}
    </div>
  );
}
