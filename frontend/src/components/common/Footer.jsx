import React from 'react';
import { Link } from 'react-router-dom';
import { FiLayers, FiGithub, FiTwitter, FiLinkedin, FiMail } from 'react-icons/fi';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="glass border-t border-white/5 dark:border-white/5 light:border-gray-200 mt-20 transition-colors duration-300">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center shadow-lg shadow-blue-500/20">
                <FiLayers className="text-white text-xl" />
              </div>
              <span className="text-xl font-bold gradient-text">QuizVerse AI</span>
            </div>
            <p className="text-gray-400 dark:text-gray-400 light:text-gray-600 text-sm max-w-md">
              Create quizzes, challenge minds, and track success with our AI-powered quiz platform.
            </p>
            <div className="flex items-center gap-4 mt-4">
              <a href="#" className="text-gray-400 dark:text-gray-400 light:text-gray-600 hover:text-blue-400 transition-colors duration-200">
                <FiGithub className="text-xl" />
              </a>
              <a href="#" className="text-gray-400 dark:text-gray-400 light:text-gray-600 hover:text-blue-400 transition-colors duration-200">
                <FiTwitter className="text-xl" />
              </a>
              <a href="#" className="text-gray-400 dark:text-gray-400 light:text-gray-600 hover:text-blue-400 transition-colors duration-200">
                <FiLinkedin className="text-xl" />
              </a>
              <a href="#" className="text-gray-400 dark:text-gray-400 light:text-gray-600 hover:text-blue-400 transition-colors duration-200">
                <FiMail className="text-xl" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white dark:text-white light:text-gray-800 font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-gray-400 dark:text-gray-400 light:text-gray-600 hover:text-blue-400 transition-colors duration-200 text-sm">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/dashboard" className="text-gray-400 dark:text-gray-400 light:text-gray-600 hover:text-blue-400 transition-colors duration-200 text-sm">
                  Dashboard
                </Link>
              </li>
              <li>
                <Link to="/leaderboard" className="text-gray-400 dark:text-gray-400 light:text-gray-600 hover:text-blue-400 transition-colors duration-200 text-sm">
                  Leaderboard
                </Link>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="text-white dark:text-white light:text-gray-800 font-semibold mb-4">Resources</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/create-quiz" className="text-gray-400 dark:text-gray-400 light:text-gray-600 hover:text-blue-400 transition-colors duration-200 text-sm">
                  Create Quiz
                </Link>
              </li>
              <li>
                <Link to="/achievements" className="text-gray-400 dark:text-gray-400 light:text-gray-600 hover:text-blue-400 transition-colors duration-200 text-sm">
                  Achievements
                </Link>
              </li>
              <li>
                <Link to="/" className="text-gray-400 dark:text-gray-400 light:text-gray-600 hover:text-blue-400 transition-colors duration-200 text-sm">
                  About
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/5 dark:border-white/5 light:border-gray-200 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-400 dark:text-gray-400 light:text-gray-600 text-sm">
            © {currentYear} QuizVerse AI. All rights reserved.
          </p>
          <div className="flex items-center gap-6 text-sm">
            <Link to="#" className="text-gray-400 dark:text-gray-400 light:text-gray-600 hover:text-blue-400 transition-colors duration-200">
              Privacy Policy
            </Link>
            <Link to="#" className="text-gray-400 dark:text-gray-400 light:text-gray-600 hover:text-blue-400 transition-colors duration-200">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;