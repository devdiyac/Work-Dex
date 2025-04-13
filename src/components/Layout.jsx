import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaCoffee } from 'react-icons/fa';
import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';
import { useStore } from '../store/store';

const Layout = () => {
  const [isLoading, setIsLoading] = useState(true);
  const { darkMode } = useStore();
  
  useEffect(() => {
    // Simulate initial loading
    setTimeout(() => {
      setIsLoading(false);
    }, 1500);
  }, []);
  
  // Loading animation variants
  const loadingVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { duration: 0.5 }
    },
    exit: { 
      opacity: 0,
      transition: { duration: 0.5 }
    }
  };
  
  // Content animation variants
  const contentVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { duration: 0.5 }
    }
  };
  
  return (
    <div className="min-h-screen w-full bg-blue-100 dark:bg-gray-900 text-gray-900 dark:text-white">
      <AnimatePresence>
        {isLoading ? (
          <motion.div
            key="loading"
            className="fixed inset-0 flex flex-col items-center justify-center bg-blue-100 dark:bg-gray-900 z-50"
            variants={loadingVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
          >
            <div className="flex flex-col items-center">
              <div className="p-4 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg mb-6">
                <FaCoffee size={36} />
              </div>
              <div className="w-16 h-16 mb-4 relative">
                <div className="absolute inset-0 rounded-full border-t-4 border-b-4 border-blue-500 animate-spin"></div>
                <div className="absolute inset-2 rounded-full border-r-4 border-l-4 border-purple-500 animate-spin animation-delay-500"></div>
              </div>
              <div className="text-xl font-medium text-gray-800 dark:text-white">
                Loading WorkDex...
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
      
      <div className="flex">
        {/* Sidebar Navigation */}
        <Navbar />
        
        {/* Main Content */}
        <motion.main
          className="flex-1 pt-8 ml-16 bg-blue-100 dark:bg-gray-900 overflow-auto"
          variants={contentVariants}
          initial="hidden"
          animate="visible"
        >
          <Outlet />
        </motion.main>
      </div>
    </div>
  );
};

export default Layout; 