import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FaPlus, FaFilter, FaSort, FaSearch, 
  FaCheck, FaCalendarAlt, FaFolder, FaTimes,
  FaBell 
} from 'react-icons/fa';
import TaskCard from './TaskCard';
import TaskForm from './TaskForm';

const TaskList = ({ tasks = [], onAddTask, onEditTask, onDeleteTask, onCompleteTask }) => {
  const [filteredTasks, setFilteredTasks] = useState(tasks);
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('all'); // all, active, completed, overdue
  const [sortBy, setSortBy] = useState('dueDate'); // dueDate, priority, name, dateAdded
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [isFilterDrawerOpen, setIsFilterDrawerOpen] = useState(false);
  const [overdueCount, setOverdueCount] = useState(0);
  
  // Helper function to check if a task is overdue
  const isTaskOverdue = (task) => {
    if (!task.dueDate || task.completed) return false;
    
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const dueDate = new Date(task.dueDate);
    dueDate.setHours(0, 0, 0, 0);
    
    return dueDate < today;
  };
  
  // Get unique categories from tasks
  const categories = [...new Set(tasks.map(task => task.category).filter(Boolean))];
  
  // Apply filters and sorting whenever tasks or filter criteria change
  useEffect(() => {
    let result = [...tasks];
    
    // Count overdue tasks
    const overdueTasks = tasks.filter(isTaskOverdue);
    setOverdueCount(overdueTasks.length);
    
    // Apply search filter
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      result = result.filter(task => 
        task.title.toLowerCase().includes(query) || 
        (task.description && task.description.toLowerCase().includes(query))
      );
    }
    
    // Apply category filter
    if (categoryFilter) {
      result = result.filter(task => task.category === categoryFilter);
    }
    
    // Apply status filter
    if (statusFilter === 'active') {
      result = result.filter(task => !task.completed);
    } else if (statusFilter === 'completed') {
      result = result.filter(task => task.completed);
    } else if (statusFilter === 'overdue') {
      result = result.filter(isTaskOverdue);
    }
    
    // Apply sorting
    result = result.sort((a, b) => {
      // Always prioritize overdue tasks at the top (unless we're viewing completed tasks)
      if (statusFilter !== 'completed') {
        const aIsOverdue = isTaskOverdue(a);
        const bIsOverdue = isTaskOverdue(b);
        
        if (aIsOverdue && !bIsOverdue) return -1;
        if (!aIsOverdue && bIsOverdue) return 1;
      }
      
      switch (sortBy) {
        case 'dueDate':
          // Sort by due date (null dates at the end)
          if (!a.dueDate) return 1;
          if (!b.dueDate) return -1;
          return new Date(a.dueDate) - new Date(b.dueDate);
        
        case 'priority':
          // Sort by priority (high > medium > low > none)
          const priorityOrder = { high: 3, medium: 2, low: 1, none: 0 };
          return priorityOrder[b.priority || 'none'] - priorityOrder[a.priority || 'none'];
        
        case 'name':
          // Sort alphabetically by title
          return a.title.localeCompare(b.title);
          
        case 'dateAdded':
          // Sort by date added (newer first)
          return new Date(b.createdAt || 0) - new Date(a.createdAt || 0);
        
        default:
          return 0;
      }
    });
    
    setFilteredTasks(result);
  }, [tasks, searchQuery, categoryFilter, statusFilter, sortBy]);
  
  // Handle opening the add task form
  const handleAddTask = () => {
    setEditingTask(null);
    setIsFormOpen(true);
  };
  
  // Handle opening the edit task form
  const handleEditTask = (task) => {
    setEditingTask(task);
    setIsFormOpen(true);
  };
  
  // Handle saving a task (either adding or editing)
  const handleSaveTask = (task) => {
    if (editingTask) {
      onEditTask({ ...task, id: editingTask.id });
    } else {
      onAddTask({ ...task, createdAt: new Date().toISOString() });
    }
  };
  
  // Clear all filters
  const clearFilters = () => {
    setSearchQuery('');
    setCategoryFilter('');
    setStatusFilter('all');
    setSortBy('dueDate');
    setIsFilterDrawerOpen(false);
  };
  
  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05
      }
    }
  };
  
  const drawerVariants = {
    hidden: { x: '100%', opacity: 0 },
    visible: { x: 0, opacity: 1, transition: { type: 'spring', stiffness: 300, damping: 30 } },
    exit: { x: '100%', opacity: 0, transition: { duration: 0.2 } }
  };
  
  return (
    <div className="h-full bg-gray-50 dark:bg-gray-900">
      {/* Search and Filter Bar */}
      <div className="sticky top-0 z-10 bg-gray-50 dark:bg-gray-800 p-4 rounded-xl shadow-sm mb-6 flex flex-col space-y-3">
        <div className="flex space-x-2">
          <div className="relative flex-1">
            <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
              <FaSearch className="text-gray-400" />
            </div>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-gray-100 dark:bg-gray-700/50 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:text-white"
              placeholder="Search tasks..."
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute inset-y-0 right-0 flex items-center pr-3 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
              >
                <FaTimes size={14} />
              </button>
            )}
          </div>
          
          {overdueCount > 0 && statusFilter !== 'overdue' && (
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setStatusFilter('overdue')}
              className="p-2 bg-red-500 text-white rounded-lg hover:bg-red-600 flex items-center"
              title={`${overdueCount} overdue task${overdueCount !== 1 ? 's' : ''}`}
            >
              <FaBell />
              <span className="ml-1 text-xs font-bold">{overdueCount}</span>
            </motion.button>
          )}
          
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsFilterDrawerOpen(true)}
            className="p-2 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600"
          >
            <FaFilter />
          </motion.button>
          
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleAddTask}
            className="p-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
          >
            <FaPlus />
          </motion.button>
        </div>
        
        {/* Active Filters */}
        {(categoryFilter || statusFilter !== 'all' || sortBy !== 'dueDate') && (
          <div className="flex flex-wrap gap-2">
            {categoryFilter && (
              <FilterTag 
                label={`Category: ${categoryFilter}`} 
                onRemove={() => setCategoryFilter('')} 
                icon={<FaFolder size={10} />}
              />
            )}
            
            {statusFilter !== 'all' && (
              <FilterTag 
                label={`Status: ${statusFilter}`} 
                onRemove={() => setStatusFilter('all')} 
                icon={statusFilter === 'overdue' ? <FaBell size={10} /> : <FaCheck size={10} />}
                className={statusFilter === 'overdue' ? 'bg-red-100 text-red-800 border-red-200' : ''}
              />
            )}
            
            {sortBy !== 'dueDate' && (
              <FilterTag 
                label={`Sort: ${sortBy}`} 
                onRemove={() => setSortBy('dueDate')} 
                icon={<FaSort size={10} />}
              />
            )}
            
            <button 
              onClick={clearFilters}
              className="text-xs text-blue-500 dark:text-blue-400 hover:underline"
            >
              Clear all
            </button>
          </div>
        )}
      </div>
      
      {/* Task List */}
      {filteredTasks.length > 0 ? (
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="show"
          className="space-y-3 bg-gray-50 dark:bg-gray-900"
        >
          <AnimatePresence>
            {filteredTasks.map(task => (
              <TaskCard
                key={task.id}
                task={task}
                onComplete={onCompleteTask}
                onDelete={onDeleteTask}
                onEdit={handleEditTask}
              />
            ))}
          </AnimatePresence>
        </motion.div>
      ) : (
        <div className="flex flex-col items-center justify-center p-8 text-gray-500 dark:text-gray-400 bg-gray-50 dark:bg-gray-900">
          <div className="w-16 h-16 rounded-full bg-gray-100 dark:bg-gray-700 flex items-center justify-center mb-4">
            {searchQuery || categoryFilter || statusFilter !== 'all' ? (
              <FaSearch className="text-gray-400" size={24} />
            ) : (
              <FaCalendarAlt className="text-gray-400" size={24} />
            )}
          </div>
          
          <h3 className="text-lg font-medium mb-1 dark:text-gray-300">
            {searchQuery || categoryFilter || statusFilter !== 'all' 
              ? 'No matching tasks found' 
              : 'No tasks yet'}
          </h3>
          
          <p className="text-sm text-center mb-4 dark:text-gray-400">
            {searchQuery || categoryFilter || statusFilter !== 'all' 
              ? 'Try changing your filters or search query' 
              : 'Get started by adding your first task'}
          </p>
          
          {(searchQuery || categoryFilter || statusFilter !== 'all') && (
            <button 
              onClick={clearFilters}
              className="text-sm text-blue-500 dark:text-blue-400 hover:underline"
            >
              Clear all filters
            </button>
          )}
          
          {!searchQuery && !categoryFilter && statusFilter === 'all' && (
            <button 
              onClick={clearFilters}
              className="text-sm text-blue-500 dark:text-blue-400 hover:underline"
            >
              Clear all filters
            </button>
          )}
        </div>
      )}
      
      {/* Task Form Modal */}
      <AnimatePresence>
        {isFormOpen && (
          <TaskForm
            initialTask={editingTask}
            onSave={handleSaveTask}
            onClose={() => setIsFormOpen(false)}
            existingCategories={categories}
          />
        )}
      </AnimatePresence>
      
      {/* Filter Drawer */}
      <AnimatePresence>
        {isFilterDrawerOpen && (
          <motion.div
            className="fixed inset-0 bg-black/50 z-30 flex justify-end"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsFilterDrawerOpen(false)}
          >
            <motion.div
              className="w-80 h-full bg-white dark:bg-gray-800 shadow-lg p-6 overflow-y-auto"
              variants={drawerVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              onClick={e => e.stopPropagation()}
            >
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-lg font-semibold text-gray-800 dark:text-white">Filters</h3>
                <button 
                  onClick={() => setIsFilterDrawerOpen(false)}
                  className="p-1 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-500 dark:text-gray-400"
                >
                  <FaTimes />
                </button>
              </div>
              
              {/* Category Filter */}
              <div className="mb-6">
                <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Category
                </h4>
                <div className="space-y-2">
                  <FilterButton
                    active={categoryFilter === ''}
                    onClick={() => setCategoryFilter('')}
                    label="All Categories"
                  />
                  {categories.map(category => (
                    <FilterButton
                      key={category}
                      active={categoryFilter === category}
                      onClick={() => setCategoryFilter(category)}
                      label={category}
                    />
                  ))}
                </div>
              </div>
              
              {/* Status Filter */}
              <div className="mb-6">
                <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Status
                </h4>
                <div className="space-y-2">
                  <FilterButton
                    active={statusFilter === 'all'}
                    onClick={() => setStatusFilter('all')}
                    label="All Tasks"
                  />
                  <FilterButton
                    active={statusFilter === 'active'}
                    onClick={() => setStatusFilter('active')}
                    label="Active Tasks"
                  />
                  <FilterButton
                    active={statusFilter === 'completed'}
                    onClick={() => setStatusFilter('completed')}
                    label="Completed Tasks"
                  />
                </div>
              </div>
              
              {/* Sort Options */}
              <div className="mb-6">
                <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Sort By
                </h4>
                <div className="space-y-2">
                  <FilterButton
                    active={sortBy === 'dueDate'}
                    onClick={() => setSortBy('dueDate')}
                    label="Due Date"
                  />
                  <FilterButton
                    active={sortBy === 'priority'}
                    onClick={() => setSortBy('priority')}
                    label="Priority"
                  />
                  <FilterButton
                    active={sortBy === 'name'}
                    onClick={() => setSortBy('name')}
                    label="Alphabetical"
                  />
                  <FilterButton
                    active={sortBy === 'dateAdded'}
                    onClick={() => setSortBy('dateAdded')}
                    label="Date Added"
                  />
                </div>
              </div>
              
              {/* Reset Filters */}
              <button
                onClick={clearFilters}
                className="w-full py-2 px-4 bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
              >
                Reset All Filters
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const FilterTag = ({ label, onRemove, icon, className = '' }) => {
  return (
    <span className={`inline-flex items-center text-xs px-2 py-1 rounded-full bg-blue-100 text-blue-800 border border-blue-200 dark:bg-blue-900/30 dark:text-blue-300 dark:border-blue-800 ${className}`}>
      {icon && <span className="mr-1">{icon}</span>}
      {label}
      <button 
        onClick={onRemove} 
        className="ml-1 text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-200"
      >
        <FaTimes size={10} />
      </button>
    </span>
  );
};

const FilterButton = ({ active, onClick, label }) => {
  return (
    <button
      onClick={onClick}
      className={`w-full text-left px-3 py-2 rounded-md transition-colors ${
        active
          ? 'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300'
          : 'bg-gray-50 dark:bg-gray-700/30 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
      }`}
    >
      {label}
    </button>
  );
};

export default TaskList; 