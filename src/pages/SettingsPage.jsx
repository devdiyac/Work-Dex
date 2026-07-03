import { useState } from 'react';
import { motion } from 'framer-motion';
import { useStore } from '../store/store';
import { 
  FaSun, FaMoon, FaBell, FaVolumeUp, 
  FaDatabase, FaSyncAlt, FaTrash, FaQuestion,
  FaSignOutAlt, FaUser
} from 'react-icons/fa';

const SettingsPage = () => {
  const { 
    darkMode, 
    toggleDarkMode, 
    settings,
    toggleSounds,
    toggleNotifications,
    user,
    logout
  } = useStore();
  
  // Settings states that aren't in the store yet
  const [autoSyncEnabled, setAutoSyncEnabled] = useState(false);
  const [pomoLength, setPomoLength] = useState(25);
  const [breakLength, setBreakLength] = useState(5);
  
  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };
  
  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };
  
  const handleDarkModeToggle = () => {
    toggleDarkMode();
    // This helps ensure the UI updates immediately
    document.documentElement.classList.toggle('dark');
    document.body.classList.toggle('dark');
  };
  
  return (
    <div className="max-w-4xl mx-auto px-4 pb-16">
      {/* Header */}
      <div className="mb-8">
        <motion.h1 
          className="text-3xl font-bold text-gray-800 dark:text-white mb-2"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          Settings
        </motion.h1>
        
        <motion.p 
          className="text-gray-600 dark:text-gray-400"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          Customize your experience and preferences.
        </motion.p>
      </div>
      
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Appearance Settings */}
        <motion.div 
          variants={itemVariants}
          className="mb-8 bg-white dark:bg-gray-800 rounded-xl shadow-sm overflow-hidden"
        >
          <div className="px-6 py-4 bg-gradient-to-r from-blue-500 to-purple-600 text-white">
            <h2 className="text-lg font-semibold">Appearance</h2>
          </div>
          
          <div className="p-6 space-y-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <div className="p-2 bg-blue-100 dark:bg-blue-900/30 rounded-full mr-3">
                  {darkMode ? <FaMoon className="text-blue-500" /> : <FaSun className="text-blue-500" />}
                </div>
                <div>
                  <h3 className="text-gray-800 dark:text-white font-medium">
                    Dark Mode
                  </h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    Switch between light and dark theme
                  </p>
                </div>
              </div>
              
              <div>
                <button 
                  onClick={handleDarkModeToggle}
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none ${
                    darkMode ? 'bg-blue-500' : 'bg-gray-300 dark:bg-gray-600'
                  }`}
                >
                  <span 
                    className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                      darkMode ? 'translate-x-6' : 'translate-x-1'
                    }`} 
                  />
                </button>
              </div>
            </div>
          </div>
        </motion.div>
        
        {/* Notification Settings */}
        <motion.div 
          variants={itemVariants}
          className="mb-8 bg-white dark:bg-gray-800 rounded-xl shadow-sm overflow-hidden"
        >
          <div className="px-6 py-4 bg-gradient-to-r from-blue-500 to-purple-600 text-white">
            <h2 className="text-lg font-semibold">Notifications & Sound</h2>
          </div>
          
          <div className="p-6 space-y-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <div className="p-2 bg-purple-100 dark:bg-purple-900/30 rounded-full mr-3">
                  <FaBell className="text-purple-500" />
                </div>
                <div>
                  <h3 className="text-gray-800 dark:text-white font-medium">
                    Task Reminders
                  </h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    Receive notifications for upcoming tasks
                  </p>
                </div>
              </div>
              
              <div>
                <button 
                  onClick={toggleNotifications}
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none ${
                    settings.notificationsEnabled ? 'bg-purple-500' : 'bg-gray-300 dark:bg-gray-600'
                  }`}
                >
                  <span 
                    className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                      settings.notificationsEnabled ? 'translate-x-6' : 'translate-x-1'
                    }`} 
                  />
                </button>
              </div>
            </div>
            
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <div className="p-2 bg-purple-100 dark:bg-purple-900/30 rounded-full mr-3">
                  <FaVolumeUp className="text-purple-500" />
                </div>
                <div>
                  <h3 className="text-gray-800 dark:text-white font-medium">
                    Sound Effects
                  </h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    Enable sounds for actions and completions
                  </p>
                </div>
              </div>
              
              <div>
                <button 
                  onClick={toggleSounds}
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none ${
                    settings.soundsEnabled ? 'bg-purple-500' : 'bg-gray-300 dark:bg-gray-600'
                  }`}
                >
                  <span 
                    className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                      settings.soundsEnabled ? 'translate-x-6' : 'translate-x-1'
                    }`} 
                  />
                </button>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Account / Authentication Settings */}
        <motion.div 
          variants={itemVariants}
          className="mb-8 bg-white dark:bg-gray-800 rounded-xl shadow-sm overflow-hidden"
        >
          <div className="px-6 py-4 bg-gradient-to-r from-blue-500 to-purple-600 text-white">
            <h2 className="text-lg font-semibold">Account</h2>
          </div>
          
          <div className="p-6 space-y-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <div className="p-2 bg-indigo-100 dark:bg-indigo-900/30 rounded-full mr-3">
                  <FaUser className="text-indigo-500" />
                </div>
                <div>
                  <h3 className="text-gray-800 dark:text-white font-medium">
                    Logged in as
                  </h3>
                  <p className="text-sm font-bold text-gray-500 dark:text-gray-400">
                    {user?.username || 'Guest'}
                  </p>
                </div>
              </div>
              
              <button 
                onClick={logout}
                className="flex items-center justify-center space-x-2 py-2 px-4 bg-rose-500 hover:bg-rose-600 active:bg-rose-700 text-white font-semibold rounded-lg shadow-sm hover:shadow transition-all"
              >
                <FaSignOutAlt />
                <span>Log Out</span>
              </button>
            </div>
          </div>
        </motion.div>
        
        {/* About & Help */}
        <motion.div 
          variants={itemVariants}
          className="bg-white dark:bg-gray-800 rounded-xl shadow-sm overflow-hidden"
        >
          <div className="px-6 py-4 bg-gradient-to-r from-blue-500 to-purple-600 text-white">
            <h2 className="text-lg font-semibold">About & Help</h2>
          </div>
          
          <div className="p-6">
            <div className="flex items-center mb-6">
              <div className="p-2 bg-purple-100 dark:bg-purple-900/30 rounded-full mr-3">
                <FaQuestion className="text-purple-500" />
              </div>
              <div>
                <h3 className="text-gray-800 dark:text-white font-medium">
                  Need Help?
                </h3>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Contact us or view our documentation
                </p>
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <button className="flex items-center justify-center py-2 px-4 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors">
                Documentation
              </button>
              <button className="flex items-center justify-center py-2 px-4 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors">
                Contact Support
              </button>
            </div>
            
            <div className="mt-6 text-center text-sm text-gray-500 dark:text-gray-400">
              <p>WorkDex • Version 1.0.0 - Made by Shrey and Diya</p>
              <p className="mt-1">© 2025 WorkDex Inc. All rights reserved.</p>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default SettingsPage; 