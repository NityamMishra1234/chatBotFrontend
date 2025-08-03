// src/components/Header.jsx
import React from 'react';
import { useNavigate } from 'react-router-dom';
import logo from '../assets/logoScratchnest.png';

const Header = () => {
  const navigate = useNavigate();

  return (
    <header className="bg-black shadow-md px-6 py-4 flex items-center justify-between">
      {/* Logo */}
      <div
        className="flex items-center cursor-pointer"
        onClick={() => navigate('/')}
      >
        <img src={logo} alt="Logo" className="h-10 w-auto mr-2 border-2 border-black rounded-2xl shadow-sm shadow-gray-200" />
        
      </div>

      {/* Login button */}
      <button
        onClick={() => navigate('/login')}
        className="bg-green-600 text-white  px-4 py-2  hover:bg-green-700 transition-all rounded-2xl"
      >
        Login
      </button>
    </header>
  );
};

export default Header;
