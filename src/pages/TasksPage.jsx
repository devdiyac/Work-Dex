import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import TodoForm from '../components/TodoForm';
import TaskCard from '../components/TaskCard';
import { FaFilter, FaSort, FaSearch, FaPaw, FaStar, FaRegSadTear, FaCheck, FaTimes } from 'react-icons/fa';
import { useStore } from '../store/store';

const TasksPage = () => {
  const { tasks, addTask, deleteTask, editTask, completeTask } = useStore();
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [filterPriority, setFilterPriority] = useState('all');
  const [filterCategory, setFilterCategory] = useState('all');
  const [sortBy, setSortBy] = useState('date');
  const [showFilters, setShowFilters] = useState(false);
  const [taskToEdit, setTaskToEdit] = useState(null);

  const getFilteredTasks = () => {
    return tasks
      .filter(task => {
        // Search term filter
        const matchesSearch = task.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                              (task.description && task.description.toLowerCase().includes(searchTerm.toLowerCase()));
        
        // Status filter
        const matchesStatus = filterStatus === 'all' || 
                             (filterStatus === 'completed' && task.completed) || 
                             (filterStatus === 'active' && !task.completed);
        
        // Priority filter
        const matchesPriority = filterPriority === 'all' || task.priority === filterPriority;
        
        // Category filter
        const matchesCategory = filterCategory === 'all' || task.category === filterCategory;
        
        return matchesSearch && matchesStatus && matchesPriority && matchesCategory;
      })
      .sort((a, b) => {
        if (sortBy === 'date') {
          return new Date(b.createdAt) - new Date(a.createdAt);
        } else if (sortBy === 'dueDate') {
          if (!a.dueDate) return 1;
          if (!b.dueDate) return -1;
          return new Date(a.dueDate) - new Date(b.dueDate);
        } else if (sortBy === 'priority') {
          const priorityOrder = { high: 1, medium: 2, low: 3, none: 4 };
          return priorityOrder[a.priority] - priorityOrder[b.priority];
        } else if (sortBy === 'alphabetical') {
          return a.title.localeCompare(b.title);
        }
        return 0;
      });
  };

  const filteredTasks = getFilteredTasks();
  const taskCategories = ['Work', 'Personal', 'Study', 'Health', 'Shopping'];
  
  // Get unique categories that exist in tasks
  const uniqueCategories = [...new Set(tasks.map(task => task.category).filter(Boolean))];
  const categories = ['all', ...uniqueCategories, ...taskCategories.filter(cat => !uniqueCategories.includes(cat))];

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="p-6"
    >
      <div className="mb-6 flex items-center">
        <motion.div 
          initial={{ x: -20 }}
          animate={{ x: 0 }}
          className="mr-3 text-3xl text-blue-600 dark:text-blue-400"
        >
          <FaPaw />
        </motion.div>
        <motion.h1 
          initial={{ y: -10, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="text-2xl font-bold text-gray-800 dark:text-white"
        >
          My Tasks
        </motion.h1>
        <motion.div 
          className="ml-3 flex items-center text-sm font-medium text-gray-500 dark:text-gray-400 bg-gray-100 dark:bg-gray-800 px-2.5 py-1 rounded-full"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.3 }}
        >
          <FaCheck className="mr-1 text-green-500" /> 
          {tasks.filter(task => task.completed).length}/{tasks.length} Done
        </motion.div>
      </div>

      <TodoForm 
        addTask={addTask}
        editTask={editTask}
        taskToEdit={taskToEdit}
        setTaskToEdit={setTaskToEdit}
      />

      <div className="mb-6">
        <div className="flex flex-wrap items-center gap-2 mb-4">
          <div className="relative flex-1 min-w-[200px]">
            <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-gray-500 dark:text-gray-400">
              <FaSearch />
            </div>
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search tasks..."
              className="pl-10 w-full p-2.5 rounded-lg border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-gray-800 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
            {searchTerm && (
              <motion.div 
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="absolute inset-y-0 right-0 flex items-center pr-3 cursor-pointer text-gray-500"
                onClick={() => setSearchTerm('')}
              >
                <FaTimes />
              </motion.div>
            )}
          </div>

          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setShowFilters(!showFilters)}
            className="p-2.5 rounded-lg bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700 border border-gray-300 dark:border-gray-600"
          >
            <FaFilter className={showFilters ? "text-blue-500" : ""} />
          </motion.button>

          <div className="relative">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="p-2.5 pl-10 pr-8 rounded-lg border border-gray-300 dark:border-gray-600 bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-white appearance-none cursor-pointer"
            >
              <option value="date">Newest</option>
              <option value="dueDate">Due Date</option>
              <option value="priority">Priority</option>
              <option value="alphabetical">A-Z</option>
            </select>
            <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-gray-500 dark:text-gray-400">
              <FaSort />
            </div>
          </div>
        </div>

        <AnimatePresence>
          {showFilters && (
            <motion.div 
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden"
            >
              <div className="p-4 bg-white dark:bg-gray-800 rounded-lg shadow-md border border-gray-200 dark:border-gray-700 mb-4">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Status</label>
                    <select
                      value={filterStatus}
                      onChange={(e) => setFilterStatus(e.target.value)}
                      className="w-full p-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-gray-800 dark:text-white"
                    >
                      <option value="all">All</option>
                      <option value="active">Active</option>
                      <option value="completed">Completed</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Priority</label>
                    <select
                      value={filterPriority}
                      onChange={(e) => setFilterPriority(e.target.value)}
                      className="w-full p-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-gray-800 dark:text-white"
                    >
                      <option value="all">All</option>
                      <option value="high">High</option>
                      <option value="medium">Medium</option>
                      <option value="low">Low</option>
                      <option value="none">None</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Category</label>
                    <select
                      value={filterCategory}
                      onChange={(e) => setFilterCategory(e.target.value)}
                      className="w-full p-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-gray-800 dark:text-white"
                    >
                      {categories.map(category => (
                        <option key={category} value={category}>
                          {category === 'all' ? 'All' : category}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {filteredTasks.length > 0 ? (
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <AnimatePresence>
            {filteredTasks.map((task, index) => (
              <motion.div
                key={task.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ delay: index * 0.05 }}
                layout
              >
                <TaskCard
                  task={task}
                  onComplete={() => completeTask(task.id)}
                  onDelete={() => deleteTask(task.id)}
                  onEdit={() => setTaskToEdit(task)}
                />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      ) : (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="flex flex-col items-center justify-center p-8 bg-gray-50 dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700"
        >
          <div className="text-4xl mb-4 text-gray-400 dark:text-gray-500">
            <FaRegSadTear />
          </div>
          <p className="text-lg font-medium text-gray-600 dark:text-gray-400 text-center mb-2">
            No tasks found
          </p>
          <p className="text-gray-500 dark:text-gray-400 text-center max-w-md">
            {searchTerm || filterStatus !== 'all' || filterPriority !== 'all' || filterCategory !== 'all'
              ? "Try adjusting your filters or search term"
              : "Create your first task to get started!"}
          </p>
          {/* Bouncing paw animation */}
          <motion.div 
            className="mt-6 text-blue-500 dark:text-blue-400 text-2xl"
            animate={{ 
              y: [0, -10, 0],
              rotate: [0, 5, 0],
              scale: [1, 1.1, 1]
            }}
            transition={{ 
              duration: 1.5, 
              repeat: Infinity,
              repeatType: "mirror"
            }}
          >
            <FaPaw />
            <motion.div 
              className="absolute inline-block text-yellow-400"
              animate={{ 
                scale: [1, 1.5, 1],
                opacity: [0.7, 1, 0.7]
              }}
              transition={{ 
                duration: 1, 
                repeat: Infinity
              }}
              style={{ top: "-10px", right: "-5px" }}
            >
              <FaStar size={10} />
            </motion.div>
          </motion.div>
        </motion.div>
      )}
    </motion.div>
  );
};

export default TasksPage; 