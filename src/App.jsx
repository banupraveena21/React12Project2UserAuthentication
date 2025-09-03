import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import AuthStatus from './components/AuthStatus'

const App = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <AuthStatus />
    </div>
  );
};

export default App;
