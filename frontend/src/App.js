import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import UserPage from './components/UserPage';
import AdminPage from './components/AdminPage';

function App() {
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  return (
    <Router>
      <div className="flex flex-col min-h-screen bg-gradient-to-br from-[#C4DFDF] via-[#E3F4F4] to-[#F8F6F4] dark:from-[#404258] dark:via-[#474E68] dark:to-[#6B728E] transition-all duration-400">
        <header className="bg-[#C4DFDF] dark:bg-[#404258] border-b border-[#D2E9E9] dark:border-[#50577A] shadow-lg p-4 relative">
          <div className="flex flex-col sm:flex-row justify-between items-center max-w-7xl mx-auto gap-3 sm:gap-0">
            
            <nav className="flex space-x-6 order-2 sm:order-1">
              <Link to="/" className="text-[#404258] dark:text-[#E3F4F4] hover:text-[#50577A] dark:hover:text-[#C4DFDF] transition font-semibold text-sm sm:text-base font-stencil">👤 User</Link>
              <Link to="/admin" className="text-[#404258] dark:text-[#E3F4F4] hover:text-[#50577A] dark:hover:text-[#C4DFDF] transition font-semibold text-sm sm:text-base font-stencil">🔐 Admin</Link>
            </nav>

            <div className="text-center order-1 sm:order-2 sm:absolute sm:left-1/2 sm:-translate-x-1/2">
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold bg-gradient-to-r from-[#1a56db] via-[#7c3aed] to-[#e11d48] bg-clip-text text-transparent whitespace-nowrap font-stencil tracking-wide">Resume Intelligence</h1>
              <p className="text-[#50577A] dark:text-[#C4DFDF] mt-0.5 font-semibold text-xs sm:text-sm font-stencil tracking-widest bg-gradient-to-r from-[#1a56db] via-[#7c3aed] to-[#e11d48] bg-clip-text text-transparent">AI-Powered Career Guidance</p>
            </div>

            <button
              onClick={() => setDarkMode(!darkMode)}
              className="order-3 p-2 rounded-lg bg-[#D2E9E9] dark:bg-[#50577A] hover:bg-[#C4DFDF] dark:hover:bg-[#6B728E] border border-[#C4DFDF] dark:border-[#6B728E] transition text-sm"
            >
              {darkMode ? '☀️' : '🌙'}
            </button>
          </div>
        </header>
        
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<UserPage />} />
            <Route path="/admin" element={<AdminPage />} />
          </Routes>
        </main>
        
        <footer className="bg-[#C4DFDF] dark:bg-[#404258] border-t border-[#D2E9E9] dark:border-[#50577A] text-[#404258] dark:text-[#E3F4F4] text-center p-4 font-stencil tracking-wide">
          <p className="bg-gradient-to-r from-[#1a56db] via-[#7c3aed] to-[#e11d48] bg-clip-text text-transparent">©Developed by <a href="https://www.linkedin.com/in/aditya-verma-07406a302/" className="hover:underline">GR-25MPA66</a></p>
        </footer>
      </div>
    </Router>
  );
}

export default App;
