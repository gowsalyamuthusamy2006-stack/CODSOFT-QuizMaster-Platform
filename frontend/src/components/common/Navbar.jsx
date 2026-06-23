import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../../hooks/useAuth';
import { useTheme } from '../../contexts/ThemeContext';
import { 
  FiHome, 
  FiPlus, 
  FiBarChart2, 
  FiAward, 
  FiUser, 
  FiLogOut, 
  FiMenu, 
  FiX, 
  FiLayers,
  FiSun,
  FiMoon
} from 'react-icons/fi';

const Navbar = () => {
  const { isAuthenticated, user, logout } = useAuth();
  const { isDark, toggleTheme } = useTheme();
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
    setIsMenuOpen(false);
  };

  const navLinks = [
    { path: '/', label: 'Home', icon: FiHome },
    { path: '/dashboard', label: 'Dashboard', icon: FiBarChart2 },
    { path: '/create-quiz', label: 'Create Quiz', icon: FiPlus },
    { path: '/leaderboard', label: 'Leaderboard', icon: FiAward },
  ];

  return (
    <nav className="glass border-b border-white/5 dark:border-white/5 light:border-gray-200 sticky top-0 z-50 transition-colors duration-300">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center shadow-lg shadow-blue-500/20">
              <FiLayers className="text-white text-xl" />
            </div>
            <span className="text-xl font-bold gradient-text">QuizVerse AI</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-1">
            {isAuthenticated ? (
              <>
                {navLinks.map((link) => (
                  <Link
                    key={link.path}
                    to={link.path}
                    className="px-4 py-2 rounded-lg text-gray-300 dark:text-gray-300 light:text-gray-700 hover:text-white dark:hover:text-white light:hover:text-gray-900 hover:bg-white/5 dark:hover:bg-white/5 light:hover:bg-gray-200 transition-all duration-200 flex items-center gap-2"
                  >
                    <link.icon className="text-sm" />
                    <span>{link.label}</span>
                  </Link>
                ))}
                
                <div className="ml-4 flex items-center gap-4">
                  {/* Theme Toggle Button */}
                  <button
                    onClick={toggleTheme}
                    className="p-2 rounded-lg text-gray-400 dark:text-gray-400 light:text-gray-600 hover:text-yellow-400 dark:hover:text-yellow-400 light:hover:text-yellow-600 hover:bg-yellow-500/10 transition-all duration-200"
                    aria-label="Toggle theme"
                  >
                    {isDark ? <FiSun className="text-lg" /> : <FiMoon className="text-lg" />}
                  </button>

                  <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-white/5 dark:bg-white/5 light:bg-gray-200">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center text-white font-semibold text-sm">
                      {user?.username?.[0]?.toUpperCase() || 'U'}
                    </div>
                    <span className="text-sm text-gray-300 dark:text-gray-300 light:text-gray-700">{user?.username}</span>
                  </div>
                  <button
                    onClick={handleLogout}
                    className="p-2 rounded-lg text-gray-400 dark:text-gray-400 light:text-gray-600 hover:text-red-400 dark:hover:text-red-400 light:hover:text-red-600 hover:bg-red-500/10 transition-all duration-200"
                  >
                    <FiLogOut className="text-lg" />
                  </button>
                </div>
              </>
            ) : (
              <div className="flex items-center gap-3">
                <button
                  onClick={toggleTheme}
                  className="p-2 rounded-lg text-gray-400 dark:text-gray-400 light:text-gray-600 hover:text-yellow-400 dark:hover:text-yellow-400 light:hover:text-yellow-600 hover:bg-yellow-500/10 transition-all duration-200"
                  aria-label="Toggle theme"
                >
                  {isDark ? <FiSun className="text-lg" /> : <FiMoon className="text-lg" />}
                </button>
                <Link
                  to="/login"
                  className="px-4 py-2 rounded-lg text-gray-300 dark:text-gray-300 light:text-gray-700 hover:text-white dark:hover:text-white light:hover:text-gray-900 hover:bg-white/5 dark:hover:bg-white/5 light:hover:bg-gray-200 transition-all duration-200"
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  className="px-4 py-2 rounded-lg bg-gradient-to-r from-blue-500 to-cyan-400 text-white font-medium hover:shadow-lg hover:shadow-blue-500/25 transition-all duration-200"
                >
                  Get Started
                </Link>
              </div>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center gap-2 md:hidden">
            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg text-gray-400 dark:text-gray-400 light:text-gray-600 hover:text-yellow-400 dark:hover:text-yellow-400 light:hover:text-yellow-600 hover:bg-yellow-500/10 transition-all duration-200"
              aria-label="Toggle theme"
            >
              {isDark ? <FiSun className="text-lg" /> : <FiMoon className="text-lg" />}
            </button>
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="p-2 rounded-lg text-gray-300 hover:text-white hover:bg-white/5 transition-all duration-200"
            >
              {isMenuOpen ? <FiX className="text-xl" /> : <FiMenu className="text-xl" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden py-4 border-t border-white/5 dark:border-white/5 light:border-gray-200"
          >
            {isAuthenticated ? (
              <div className="space-y-2">
                {navLinks.map((link) => (
                  <Link
                    key={link.path}
                    to={link.path}
                    onClick={() => setIsMenuOpen(false)}
                    className="flex items-center gap-3 px-4 py-3 rounded-lg text-gray-300 dark:text-gray-300 light:text-gray-700 hover:text-white dark:hover:text-white light:hover:text-gray-900 hover:bg-white/5 dark:hover:bg-white/5 light:hover:bg-gray-200 transition-all duration-200"
                  >
                    <link.icon className="text-lg" />
                    <span>{link.label}</span>
                  </Link>
                ))}
                <button
                  onClick={handleLogout}
                  className="flex items-center gap-3 px-4 py-3 rounded-lg text-red-400 hover:text-red-300 hover:bg-red-500/10 transition-all duration-200 w-full"
                >
                  <FiLogOut className="text-lg" />
                  <span>Logout</span>
                </button>
              </div>
            ) : (
              <div className="space-y-3 px-4">
                <Link
                  to="/login"
                  onClick={() => setIsMenuOpen(false)}
                  className="block w-full text-center px-4 py-3 rounded-lg text-gray-300 dark:text-gray-300 light:text-gray-700 hover:text-white dark:hover:text-white light:hover:text-gray-900 hover:bg-white/5 dark:hover:bg-white/5 light:hover:bg-gray-200 transition-all duration-200"
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  onClick={() => setIsMenuOpen(false)}
                  className="block w-full text-center px-4 py-3 rounded-lg bg-gradient-to-r from-blue-500 to-cyan-400 text-white font-medium"
                >
                  Get Started
                </Link>
              </div>
            )}
          </motion.div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;