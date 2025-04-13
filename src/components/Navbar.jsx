import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  FaSun, FaMoon, FaTasks, FaClock, FaTrophy, FaCog, FaCoffee,
  FaHeart, FaStar, FaHourglassHalf, FaBook, FaCalendarAlt
} from 'react-icons/fa';
import { useStore } from '../store/store';

const Navbar = () => {
  const { darkMode, toggleDarkMode } = useStore();
  const location = useLocation();
  
  const handleDarkModeToggle = () => {
    toggleDarkMode();
    // This helps ensure the UI updates immediately
    document.documentElement.classList.toggle('dark');
    document.body.classList.toggle('dark');
  };
  
  return (
    <motion.nav 
      className="fixed top-0 left-0 w-16 h-screen flex flex-col items-center py-8 bg-blue-100 dark:bg-gray-900 shadow-lg z-50"
      initial={{ x: -50 }}
      animate={{ x: 0 }}
      transition={{ duration: 0.5 }}
    >
      {/* Logo */}
      <motion.div 
        className="mb-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
      >
        <Link to="/" className="flex flex-col items-center">
          <motion.div 
            className="p-3 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-md mb-1"
            whileHover={{ 
              scale: 1.1,
              rotate: [0, -10, 10, -10, 0],
              transition: { duration: 0.5 }
            }}
            animate={{ 
              y: [0, -5, 0],
              scale: [1, 1.05, 1] 
            }}
            transition={{ 
              duration: 2, 
              repeat: Infinity, 
              repeatType: "reverse" 
            }}
          >
            <FaCoffee size={22} />
            <motion.div 
              className="absolute -top-1 -right-1 text-yellow-300" 
              animate={{ 
                scale: [1, 1.3, 1],
                opacity: [0.7, 1, 0.7]
              }}
              transition={{ 
                duration: 1.5, 
                repeat: Infinity, 
                repeatType: "reverse"
              }}
            >
              <FaStar size={10} />
            </motion.div>
          </motion.div>
          <motion.div 
            className="text-xs font-bold text-gray-800 dark:text-white tracking-wide"
            animate={{ 
              y: [0, 2, 0] 
            }}
            transition={{ 
              duration: 2, 
              repeat: Infinity, 
              repeatType: "reverse",
              delay: 0.5
            }}
          >
            WorkDex
          </motion.div>
        </Link>
      </motion.div>

      <div className="flex flex-col items-center space-y-8">
        <motion.div
          whileHover={{ scale: 1.2 }}
          whileTap={{ scale: 0.9 }}
          className="relative"
        >
          <button 
            onClick={handleDarkModeToggle}
            className="p-3 rounded-full bg-blue-100 dark:bg-gray-800 text-gray-800 dark:text-yellow-300 shadow-md hover:shadow-lg transition-shadow"
          >
            {darkMode ? <FaSun size={20} /> : <FaMoon size={20} />}
          </button>
          <motion.div 
            className={`absolute -top-1 -right-1 ${darkMode ? 'text-yellow-400' : 'text-blue-400'}`}
            animate={{ 
              scale: [1, 1.5, 1],
              opacity: [0.7, 1, 0.7]
            }}
            transition={{ 
              duration: 2, 
              repeat: Infinity
            }}
          >
            <FaStar size={8} />
          </motion.div>
        </motion.div>

        <NavItem 
          icon={<FaTasks size={20} />} 
          label="Tasks" 
          path="/" 
          isActive={location.pathname === '/'} 
          color="blue"
        />
        <NavItem 
          icon={<FaBook size={20} />} 
          label="Study Room" 
          path="/study" 
          isActive={location.pathname === '/study'} 
          color="indigo"
        />
        <NavItem 
          icon={<FaHourglassHalf size={20} />} 
          label="Pomodoro" 
          path="/pomodoro" 
          isActive={location.pathname === '/pomodoro'} 
          color="purple"
        />
        <NavItem 
          icon={<FaCalendarAlt size={20} />} 
          label="Important Dates" 
          path="/reminders" 
          isActive={location.pathname === '/reminders'} 
          color="pink"
        />
        <NavItem 
          icon={<FaTrophy size={20} />} 
          label="Achievements" 
          path="/achievements" 
          isActive={location.pathname === '/achievements'} 
          color="amber"
        />
        <NavItem 
          icon={<FaCog size={20} />} 
          label="Settings" 
          path="/settings" 
          isActive={location.pathname === '/settings'} 
          color="purple"
        />
      </div>
      
      {/* Love indicator at bottom */}
      <motion.div 
        className="mt-auto mb-4 text-pink-500 dark:text-pink-400"
        animate={{ 
          scale: [1, 1.2, 1],
        }}
        transition={{ 
          duration: 1.5, 
          repeat: Infinity,
          repeatType: "reverse"
        }}
      >
        <FaHeart size={16} />
      </motion.div>
    </motion.nav>
  );
};

const NavItem = ({ icon, label, path, isActive = false, color = "blue" }) => {
  const getActiveClass = () => {
    if (!isActive) return 'bg-blue-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300';
    
    switch (color) {
      case "blue": return 'bg-blue-500 text-white';
      case "indigo": return 'bg-indigo-500 text-white';
      case "amber": return 'bg-amber-500 text-white';
      case "purple": return 'bg-purple-500 text-white';
      case "pink": return 'bg-pink-500 text-white';
      default: return 'bg-blue-500 text-white';
    }
  };
  
  const getDotClass = () => {
    switch (color) {
      case "blue": return 'bg-blue-300';
      case "indigo": return 'bg-indigo-300';
      case "amber": return 'bg-amber-300';
      case "purple": return 'bg-purple-300';
      case "pink": return 'bg-pink-300';
      default: return 'bg-blue-300';
    }
  };
  
  return (
    <motion.div
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      className="relative group"
    >
      <Link 
        to={path}
        className={`p-3 rounded-full flex items-center justify-center shadow-md ${getActiveClass()}`}
      >
        {icon}
        {isActive && (
          <motion.div 
            className={`absolute w-2 h-2 rounded-full ${getDotClass()} -top-1 -right-1`}
            animate={{ 
              scale: [1, 1.5, 1],
              opacity: [0.7, 1, 0.7]
            }}
            transition={{ 
              duration: 1.5, 
              repeat: Infinity
            }}
          />
        )}
      </Link>
      <div className="absolute left-16 origin-left scale-0 bg-blue-100 dark:bg-gray-800 text-gray-800 dark:text-white px-3 py-1 rounded-md shadow-lg whitespace-nowrap group-hover:scale-100 transition-all duration-200">
        {label}
      </div>
    </motion.div>
  );
};

export default Navbar; 