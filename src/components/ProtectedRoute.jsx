import { useEffect } from 'react';
import { Navigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaCoffee } from 'react-icons/fa';
import { useStore } from '../store/store';

const ProtectedRoute = ({ children }) => {
  const { isAuthenticated, authLoading, initializeAuth } = useStore();

  useEffect(() => {
    initializeAuth();
  }, [initializeAuth]);

  if (authLoading) {
    return (
      <div className="fixed inset-0 flex flex-col items-center justify-center bg-blue-50 dark:bg-gray-950 z-50">
        <motion.div 
          className="flex flex-col items-center"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.3 }}
        >
          <motion.div 
            className="p-5 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-xl mb-6"
            animate={{ 
              y: [0, -10, 0],
            }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
              repeatType: "reverse",
              ease: "easeInOut"
            }}
          >
            <FaCoffee size={40} />
          </motion.div>
          <div className="w-12 h-12 mb-4 relative">
            <div className="absolute inset-0 rounded-full border-t-4 border-b-4 border-blue-500 animate-spin"></div>
            <div className="absolute inset-1.5 rounded-full border-r-4 border-l-4 border-purple-500 animate-spin animation-delay-500"></div>
          </div>
          <motion.div 
            className="text-lg font-medium text-gray-700 dark:text-gray-300 tracking-wider"
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            Verifying Session...
          </motion.div>
        </motion.div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return children;
};

export default ProtectedRoute;
