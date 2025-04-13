import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { v4 as uuidv4 } from 'uuid';
import { 
  FaPlus, FaTimes, FaCalendarAlt, FaTag, FaFlag,
  FaExclamation, FaBookmark, FaRegSmile, FaStar
} from 'react-icons/fa';

const TodoForm = ({ addTask, editTask, taskToEdit, setTaskToEdit }) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [dueDate, setDueDate] = useState('');
  const [priority, setPriority] = useState('none');
  const [category, setCategory] = useState('');
  const [formOpen, setFormOpen] = useState(false);

  useEffect(() => {
    if (taskToEdit) {
      setTitle(taskToEdit.title || '');
      setDescription(taskToEdit.description || '');
      setDueDate(taskToEdit.dueDate?.split('T')[0] || '');
      setPriority(taskToEdit.priority || 'none');
      setCategory(taskToEdit.category || '');
      setFormOpen(true);
    }
  }, [taskToEdit]);

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const task = {
      id: taskToEdit ? taskToEdit.id : uuidv4(),
      title,
      description,
      dueDate: dueDate ? new Date(dueDate).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' }) : null,
      priority,
      category,
      completed: taskToEdit ? taskToEdit.completed : false,
      createdAt: taskToEdit ? taskToEdit.createdAt : new Date().toISOString(),
    };

    if (taskToEdit) {
      editTask(task);
      setTaskToEdit(null);
    } else {
      addTask(task);
    }

    // Reset form
    setTitle('');
    setDescription('');
    setDueDate('');
    setPriority('none');
    setCategory('');
    setFormOpen(false);
    
    // Show confetti animation
    showConfetti();
  };

  const showConfetti = () => {
    // This function could create a DOM element with confetti animation
    // Simple implementation for now with a temporary element
    const confetti = document.createElement('div');
    confetti.className = 'fixed top-0 left-0 w-full h-full pointer-events-none z-50';
    confetti.innerHTML = Array(20).fill('').map(() => {
      const left = Math.random() * 100;
      const animDuration = 0.5 + Math.random() * 1;
      const size = 8 + Math.random() * 12;
      return `<div class="absolute text-yellow-400" style="left:${left}%; top:-10px; animation: fall ${animDuration}s linear forwards;">
        <div class="animate-spin" style="font-size:${size}px">✨</div>
      </div>`;
    }).join('');
    
    document.body.appendChild(confetti);
    setTimeout(() => document.body.removeChild(confetti), 2000);
  };

  const handleCancel = () => {
    setTitle('');
    setDescription('');
    setDueDate('');
    setPriority('none');
    setCategory('');
    setFormOpen(false);
    setTaskToEdit(null);
  };

  const priorityOptions = [
    { value: 'high', label: 'High', icon: <FaExclamation className="text-red-500" />, color: 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-300 border-red-300' },
    { value: 'medium', label: 'Medium', icon: <FaExclamation className="text-yellow-500" />, color: 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-300 border-yellow-300' },
    { value: 'low', label: 'Low', icon: <FaBookmark className="text-blue-500" />, color: 'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 border-blue-300' },
    { value: 'none', label: 'None', icon: <FaRegSmile className="text-gray-500" />, color: 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 border-gray-300' },
  ];

  const categoryOptions = [
    { value: 'Work', icon: <FaPlus className="text-blue-500" /> },
    { value: 'Personal', icon: <FaPlus className="text-purple-500" /> },
    { value: 'Study', icon: <FaPlus className="text-green-500" /> },
    { value: 'Health', icon: <FaPlus className="text-red-500" /> },
    { value: 'Shopping', icon: <FaPlus className="text-yellow-500" /> },
  ];

  return (
    <div className="mb-8">
      <AnimatePresence>
        {!formOpen && (
          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setFormOpen(true)}
            className="flex items-center justify-center w-full p-3 rounded-xl bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white font-medium shadow-md hover:shadow-lg transition-all"
          >
            <FaPlus className="mr-2" /> 
            <span>Add New Task</span>
            <FaStar className="ml-2 text-yellow-300 animate-pulse" />
          </motion.button>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {formOpen && (
          <motion.form
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ type: 'spring', stiffness: 300, damping: 25 }}
            onSubmit={handleSubmit}
            className="bg-white dark:bg-gray-800 rounded-xl p-5 shadow-md border border-gray-200 dark:border-gray-700"
          >
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-bold text-gray-800 dark:text-white">
                {taskToEdit ? 'Edit Task' : 'New Task'}
              </h3>
              <motion.button
                whileHover={{ scale: 1.1, rotate: 90 }}
                whileTap={{ scale: 0.9 }}
                type="button"
                onClick={handleCancel}
                className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300"
              >
                <FaTimes />
              </motion.button>
            </div>

            <div className="space-y-4">
              <motion.div 
                initial={{ x: -10, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.1 }}
              >
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Task title"
                  required
                  className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-gray-800 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                />
              </motion.div>

              <motion.div
                initial={{ x: -10, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.2 }}
              >
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Description (optional)"
                  rows="3"
                  className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-gray-800 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                ></textarea>
              </motion.div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <motion.div 
                  initial={{ x: -10, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.3 }}
                  className="relative"
                >
                  <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-gray-500 dark:text-gray-400">
                    <FaCalendarAlt />
                  </div>
                  <input
                    type="date"
                    value={dueDate}
                    onChange={(e) => setDueDate(e.target.value)}
                    className="w-full pl-10 px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-gray-800 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                  />
                </motion.div>

                <motion.div 
                  initial={{ x: -10, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.4 }}
                  className="relative"
                >
                  <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-gray-500 dark:text-gray-400">
                    <FaTag />
                  </div>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full pl-10 px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-gray-800 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 appearance-none"
                  >
                    <option value="">Select category</option>
                    {categoryOptions.map(opt => (
                      <option key={opt.value} value={opt.value}>{opt.value}</option>
                    ))}
                  </select>
                </motion.div>
              </div>

              <motion.div 
                initial={{ x: -10, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.5 }}
              >
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  <FaFlag className="inline mr-2" /> Priority
                </label>
                <div className="flex flex-wrap gap-2">
                  {priorityOptions.map((option) => (
                    <motion.button
                      key={option.value}
                      type="button"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => setPriority(option.value)}
                      className={`px-3 py-1.5 rounded-full border flex items-center space-x-2 transition-all ${
                        priority === option.value 
                          ? option.color + ' border-opacity-100 font-semibold' 
                          : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 border-gray-300 dark:border-gray-600 opacity-75'
                      }`}
                    >
                      {option.icon}
                      <span>{option.label}</span>
                      {priority === option.value && (
                        <motion.span 
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          className="ml-1 text-yellow-500"
                        >
                          <FaStar size={12} />
                        </motion.span>
                      )}
                    </motion.button>
                  ))}
                </div>
              </motion.div>

              <div className="flex justify-end space-x-2 pt-2">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  type="button"
                  onClick={handleCancel}
                  className="px-4 py-2 rounded-lg bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 font-medium hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
                >
                  Cancel
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  type="submit"
                  className="px-4 py-2 rounded-lg bg-gradient-to-r from-blue-500 to-purple-600 text-white font-medium shadow-md hover:shadow-lg transition-all"
                >
                  {taskToEdit ? 'Update' : 'Add'} Task
                  <FaStar className="inline ml-2 text-yellow-300" />
                </motion.button>
              </div>
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
};

export default TodoForm; 