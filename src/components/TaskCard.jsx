import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaCheck, FaTrash, FaEdit, FaClock, FaFlag, FaStar, FaHeart } from 'react-icons/fa';

const TaskCard = ({ task, onComplete, onDelete, onEdit }) => {
  const [isHovered, setIsHovered] = useState(false);
  const [showPopper, setShowPopper] = useState(false);
  
  // Priority colors and emojis
  const priorityInfo = {
    high: { 
      color: 'border-l-4 border-red-500 dark:border-red-400',
      emoji: '🔥',
      label: 'High Priority' 
    },
    medium: { 
      color: 'border-l-4 border-yellow-500 dark:border-yellow-400',
      emoji: '⚡',
      label: 'Medium Priority'
    },
    low: { 
      color: 'border-l-4 border-green-500 dark:border-green-400',
      emoji: '🍃',
      label: 'Low Priority'
    },
    none: { 
      color: 'border-l-4 border-gray-300 dark:border-gray-600',
      emoji: '📝',
      label: 'No Priority'
    }
  };
  
  // Category icons
  const categoryIcons = {
    Work: '💼',
    Personal: '🏠',
    Study: '📚',
    Health: '🥗',
    Shopping: '🛒',
    default: '📋'
  };
  
  // Format date function
  const formatDate = (dateString) => {
    if (!dateString) return '';
    
    const date = new Date(dateString);
    
    // Check if date is valid
    if (isNaN(date.getTime())) return dateString;
    
    // Format: Month Day, Year (e.g., "Jan 15, 2024")
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };  
  // Calculate due date status
  const getDueDateStatus = () => {
    if (!task.dueDate) return null;
    
    const today = new Date();
    const dueDate = new Date(task.dueDate);
    const daysDifference = Math.floor((dueDate - today) / (1000 * 60 * 60 * 24));
    
    if (daysDifference < 0) return 'overdue';
    if (daysDifference === 0) return 'today';
    if (daysDifference === 1) return 'tomorrow';
    if (daysDifference < 7) return 'thisWeek';
    return 'future';
  };
  
  const dueDateStatus = getDueDateStatus();
  const dueDateEmoji = dueDateStatus === 'overdue' ? '⏰' : 
                       dueDateStatus === 'today' ? '📅' : 
                       dueDateStatus === 'tomorrow' ? '🗓️' : '📆';
  
  // Get category icon
  const getCategoryIcon = (category) => {
    return categoryIcons[category] || categoryIcons.default;
  };
  
  const handleComplete = (taskId) => {
    // Show the popper when completing a task
    if (!task.completed) {
      setShowPopper(true);
      setTimeout(() => setShowPopper(false), 2000);
    }
    onComplete(taskId);
  };
  
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.8 }}
      whileHover={{ scale: 1.02, boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.1)" }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      className={`relative p-4 rounded-lg shadow-sm mb-3 backdrop-blur-sm 
        ${dueDateStatus === 'overdue' && !task.completed 
          ? 'bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800' 
          : 'bg-white dark:bg-gray-800'} 
        ${priorityInfo[task.priority || 'none'].color}`}
    >
      {/* Party Popper Animation */}
      <AnimatePresence>
        {showPopper && (
          <motion.div 
            className="absolute z-10"
            initial={{ opacity: 0, scale: 0, x: 40, y: 0 }}
            animate={{ 
              opacity: [0, 1, 1, 0],
              scale: [0.5, 1.5, 1.2, 0.8],
              x: [40, 80, 100, 120],
              y: [0, -60, -40, -30] 
            }}
            transition={{ duration: 1.5 }}
            style={{ fontSize: '2.5rem', transformOrigin: 'center' }}
          >
            🎉
          </motion.div>
        )}
      </AnimatePresence>
      
      {/* Party Popper Animation - Second popper */}
      <AnimatePresence>
        {showPopper && (
          <motion.div 
            className="absolute z-10"
            initial={{ opacity: 0, scale: 0, x: 20, y: 10 }}
            animate={{ 
              opacity: [0, 1, 1, 0],
              scale: [0.3, 1.2, 1, 0.7],
              x: [-20, -40, -60, -80],
              y: [10, -40, -20, -10] 
            }}
            transition={{ duration: 1.5, delay: 0.2 }}
            style={{ fontSize: '2rem', transformOrigin: 'center' }}
          >
            🎊
          </motion.div>
        )}
      </AnimatePresence>
      
      {/* Priority Indicator */}
      <div className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-white dark:bg-gray-700 shadow-md flex items-center justify-center">
        <span role="img" aria-label={priorityInfo[task.priority || 'none'].label}>
          {priorityInfo[task.priority || 'none'].emoji}
        </span>
      </div>
      
      {/* Overdue indicator for overdue tasks */}
      {dueDateStatus === 'overdue' && !task.completed && (
        <div className="absolute -top-2 -left-2 px-2 py-0.5 rounded-full bg-red-500 text-white text-xs font-bold shadow-md">
          Overdue
        </div>
      )}
      
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <div className="flex items-center">
            <motion.button 
              whileTap={{ scale: 0.8 }}
              onClick={() => handleComplete(task.id)}
              className={`w-5 h-5 mr-3 rounded-full border-2 flex items-center justify-center ${
                task.completed 
                  ? 'bg-blue-500 border-blue-500 text-white' 
                  : 'border-gray-400 dark:border-gray-600'
              }`}
            >
              {task.completed && <FaCheck size={10} />}
            </motion.button>
            
            <div className="flex items-center">
              <h3 className={`font-medium relative ${
                task.completed ? 'text-gray-500 dark:text-gray-400' : 'text-gray-900 dark:text-white'
              }`}>
                {task.title}
                
                {/* Strike-through animation line */}
                {task.completed && (
                  <motion.div
                    className="absolute h-0.5 bg-red-500 dark:bg-red-400 top-1/2 left-0 z-0 rounded-full"
                    initial={{ width: 0, left: 0 }}
                    animate={{ width: '100%' }}
                    transition={{ 
                      duration: 0.5, 
                      ease: "easeOut",
                      delay: 0.1
                    }}
                  />
                )}
              </h3>
              
              {task.completed && (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ 
                    type: "spring",
                    stiffness: 260,
                    damping: 20 
                  }}
                  className="ml-2 text-green-500"
                >
                  <FaHeart className="text-pink-500" size={12} />
                </motion.div>
              )}
            </div>
          </div>
          
          {task.description && (
            <p className="mt-1 text-sm text-gray-600 dark:text-gray-400 ml-8">
              {task.description}
            </p>
          )}
          
          <div className="mt-2 ml-8 flex flex-wrap gap-2">
            {task.category && (
              <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-300">
                <span className="mr-1">{getCategoryIcon(task.category)}</span>
                {task.category}
              </span>
            )}
            
            {task.dueDate && (
              <span 
                className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${
                  dueDateStatus === 'overdue' ? 'bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-300' :
                  dueDateStatus === 'today' ? 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-800 dark:text-yellow-300' :
                  'bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-gray-300'
                }`}
              >
                <span className="mr-1">{dueDateEmoji}</span>
                {formatDate(task.dueDate)}
              </span>
            )}
          </div>
        </div>
        
        {/* Action buttons */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: isHovered ? 1 : 0 }}
          className="flex space-x-1"
        >
          <ActionButton onClick={() => onEdit(task)} icon={<FaEdit />} color="blue" />
          <ActionButton onClick={() => onDelete(task.id)} icon={<FaTrash />} color="red" />
        </motion.div>
      </div>
      
      {/* Task completion animation */}
      {task.completed && (
        <motion.div 
          initial={{ width: 0 }}
          animate={{ width: '100%' }}
          className="absolute bottom-0 left-0 h-1 bg-gradient-to-r from-green-400 to-blue-500 rounded-b-lg"
        />
      )}
      
      {/* Sparkle effects for completed tasks */}
      {task.completed && (
        <>
          <motion.div
            className="absolute -top-1 -left-1 w-3 h-3 rounded-full bg-yellow-300"
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.2, 0.8, 0.2],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              repeatType: "reverse"
            }}
          />
          <motion.div
            className="absolute -bottom-1 -right-1 w-2 h-2 rounded-full bg-blue-300"
            animate={{
              scale: [1, 1.5, 1],
              opacity: [0.2, 0.7, 0.2],
            }}
            transition={{
              duration: 2.5,
              repeat: Infinity,
              repeatType: "reverse",
              delay: 0.5
            }}
          />
        </>
      )}
    </motion.div>
  );
};

const ActionButton = ({ onClick, icon, color }) => {
  const colorClasses = {
    blue: 'bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 hover:bg-blue-200 dark:hover:bg-blue-800/50',
    red: 'bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400 hover:bg-red-200 dark:hover:bg-red-800/50',
  };
  
  return (
    <motion.button
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      onClick={onClick}
      className={`p-1.5 rounded-full ${colorClasses[color]}`}
    >
      {icon}
    </motion.button>
  );
};

export default TaskCard; 