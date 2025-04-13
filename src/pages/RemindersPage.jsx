import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useStore } from '../store/store';
import { 
  FaBirthdayCake, 
  FaCalendarAlt, 
  FaPlus, 
  FaTrash, 
  FaEdit, 
  FaSave, 
  FaTimes,
  FaBell,
  FaCalendarCheck,
  FaSearch
} from 'react-icons/fa';

const RemindersPage = () => {
  const { reminders, addReminder, editReminder, deleteReminder } = useStore();
  const [activeTab, setActiveTab] = useState('all'); // all, birthdays, events
  const [isAddingReminder, setIsAddingReminder] = useState(false);
  const [editingReminderId, setEditingReminderId] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  
  const [newReminder, setNewReminder] = useState({
    title: '',
    date: '',
    type: 'birthday',
    note: '',
    repeat: 'yearly'
  });

  // Get today's date in YYYY-MM-DD format for the date input
  const today = new Date().toISOString().split('T')[0];
  
  // Filter reminders based on active tab and search query
  const filteredReminders = reminders?.filter(reminder => {
    const matchesTab = activeTab === 'all' || reminder.type === activeTab;
    const matchesSearch = searchQuery === '' || 
      reminder.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (reminder.note && reminder.note.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesTab && matchesSearch;
  }) || [];
  
  // Sort reminders by upcoming date
  const sortedReminders = [...filteredReminders].sort((a, b) => {
    return getNextOccurrence(a.date) - getNextOccurrence(b.date);
  });
  
  // Calculate the next occurrence of a date
  function getNextOccurrence(dateStr) {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    const [year, month, day] = dateStr.split('-').map(Number);
    
    // Create this year's occurrence
    const thisYear = new Date(today.getFullYear(), month - 1, day);
    
    // If it's already past, return next year's date
    if (thisYear < today) {
      return new Date(today.getFullYear() + 1, month - 1, day);
    }
    
    return thisYear;
  }
  
  // Calculate days until the next occurrence
  function getDaysUntil(dateStr) {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    const nextDate = getNextOccurrence(dateStr);
    const timeDiff = nextDate.getTime() - today.getTime();
    const daysDiff = Math.ceil(timeDiff / (1000 * 60 * 60 * 24));
    
    return daysDiff;
  }
  
  // Get a descriptive string for the date
  function getDateDescription(dateStr) {
    const days = getDaysUntil(dateStr);
    
    if (days === 0) return 'Today!';
    if (days === 1) return 'Tomorrow!';
    if (days <= 7) return `In ${days} days`;
    if (days <= 30) return `In ${Math.floor(days / 7)} weeks`;
    
    return `In ${Math.floor(days / 30)} months`;
  }
  
  // Format a date for display
  function formatDate(dateStr) {
    const [year, month, day] = dateStr.split('-');
    const date = new Date(year, month - 1, day);
    
    return date.toLocaleDateString('en-US', {
      month: 'long',
      day: 'numeric'
    });
  }
  
  // Handle form submission for new reminder
  const handleAddReminder = (e) => {
    e.preventDefault();
    
    if (newReminder.title.trim() === '' || !newReminder.date) {
      return; // Don't add empty reminders
    }
    
    if (editingReminderId) {
      editReminder({ ...newReminder, id: editingReminderId });
      setEditingReminderId(null);
    } else {
      addReminder(newReminder);
    }
    
    // Reset form
    setNewReminder({
      title: '',
      date: '',
      type: 'birthday',
      note: '',
      repeat: 'yearly'
    });
    
    setIsAddingReminder(false);
  };
  
  // Edit an existing reminder
  const handleEditClick = (reminder) => {
    setNewReminder({ ...reminder });
    setEditingReminderId(reminder.id);
    setIsAddingReminder(true);
  };
  
  // Cancel editing
  const handleCancelEdit = () => {
    setNewReminder({
      title: '',
      date: '',
      type: 'birthday',
      note: '',
      repeat: 'yearly'
    });
    setEditingReminderId(null);
    setIsAddingReminder(false);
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
          Important Dates
        </motion.h1>
        
        <motion.p 
          className="text-gray-600 dark:text-gray-400"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          Never miss an important date again. Track birthdays and special events.
        </motion.p>
      </div>
      
      {/* Search and Add Bar */}
      <div className="mb-6 flex flex-wrap gap-3 items-center justify-between">
        <div className="relative">
          <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search reminders..."
            className="pl-10 pr-4 py-2 bg-white dark:bg-gray-800 rounded-lg border border-gray-300 dark:border-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        
        <button
          onClick={() => setIsAddingReminder(true)}
          className="flex items-center px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg"
        >
          <FaPlus className="mr-2" /> Add Date
        </button>
      </div>
      
      {/* Tabs */}
      <div className="mb-6 flex border-b border-gray-200 dark:border-gray-700">
        <button
          onClick={() => setActiveTab('all')}
          className={`px-4 py-2 font-medium ${
            activeTab === 'all'
              ? 'text-blue-500 border-b-2 border-blue-500'
              : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300'
          }`}
        >
          All Dates
        </button>
        <button
          onClick={() => setActiveTab('birthday')}
          className={`px-4 py-2 font-medium ${
            activeTab === 'birthday'
              ? 'text-blue-500 border-b-2 border-blue-500'
              : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300'
          }`}
        >
          <FaBirthdayCake className="inline mr-1" /> Birthdays
        </button>
        <button
          onClick={() => setActiveTab('event')}
          className={`px-4 py-2 font-medium ${
            activeTab === 'event'
              ? 'text-blue-500 border-b-2 border-blue-500'
              : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300'
          }`}
        >
          <FaCalendarAlt className="inline mr-1" /> Events
        </button>
      </div>
      
      {/* Add/Edit Form */}
      {isAddingReminder && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6 bg-white dark:bg-gray-800 rounded-lg p-4 shadow-md"
        >
          <h2 className="text-lg font-semibold mb-4 text-gray-800 dark:text-white">
            {editingReminderId ? 'Edit Reminder' : 'Add New Reminder'}
          </h2>
          
          <form onSubmit={handleAddReminder} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Title
                </label>
                <input
                  type="text"
                  value={newReminder.title}
                  onChange={(e) => setNewReminder(prev => ({ ...prev, title: e.target.value }))}
                  placeholder="E.g., Mom's Birthday"
                  className="w-full px-3 py-2 bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500"
                  required
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Date
                </label>
                <input
                  type="date"
                  value={newReminder.date}
                  onChange={(e) => setNewReminder(prev => ({ ...prev, date: e.target.value }))}
                  min={editingReminderId ? undefined : today}
                  className="w-full px-3 py-2 bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500"
                  required
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Type
                </label>
                <select
                  value={newReminder.type}
                  onChange={(e) => setNewReminder(prev => ({ ...prev, type: e.target.value }))}
                  className="w-full px-3 py-2 bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500"
                >
                  <option value="birthday">Birthday</option>
                  <option value="event">Event</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Repeat
                </label>
                <select
                  value={newReminder.repeat}
                  onChange={(e) => setNewReminder(prev => ({ ...prev, repeat: e.target.value }))}
                  className="w-full px-3 py-2 bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500"
                >
                  <option value="yearly">Yearly</option>
                  <option value="once">One-time Only</option>
                </select>
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Note (Optional)
              </label>
              <textarea
                value={newReminder.note}
                onChange={(e) => setNewReminder(prev => ({ ...prev, note: e.target.value }))}
                placeholder="Additional details..."
                className="w-full px-3 py-2 bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500"
                rows={3}
              />
            </div>
            
            <div className="flex justify-end space-x-2">
              <button
                type="button"
                onClick={handleCancelEdit}
                className="px-4 py-2 bg-gray-200 hover:bg-gray-300 dark:bg-gray-700 dark:hover:bg-gray-600 text-gray-800 dark:text-white rounded-md flex items-center"
              >
                <FaTimes className="mr-1" /> Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-md flex items-center"
              >
                <FaSave className="mr-1" /> Save
              </button>
            </div>
          </form>
        </motion.div>
      )}
      
      {/* Reminders List */}
      <div className="space-y-4">
        {sortedReminders.length === 0 ? (
          <div className="text-center py-12 bg-white dark:bg-gray-800 rounded-lg">
            <FaCalendarAlt className="mx-auto text-gray-400 dark:text-gray-600 mb-4" size={48} />
            <h3 className="text-xl font-medium text-gray-700 dark:text-gray-300 mb-2">
              No reminders found
            </h3>
            <p className="text-gray-500 dark:text-gray-400">
              {searchQuery 
                ? "Try a different search term"
                : "Add important dates to see them here"}
            </p>
          </div>
        ) : (
          sortedReminders.map(reminder => (
            <ReminderCard
              key={reminder.id}
              reminder={reminder}
              onDelete={deleteReminder}
              onEdit={handleEditClick}
              daysUntil={getDaysUntil(reminder.date)}
              dateDescription={getDateDescription(reminder.date)}
              formattedDate={formatDate(reminder.date)}
            />
          ))
        )}
      </div>
    </div>
  );
};

const ReminderCard = ({ reminder, onDelete, onEdit, daysUntil, dateDescription, formattedDate }) => {
  const isUpcoming = daysUntil <= 7;
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className={`p-4 rounded-lg shadow-sm ${
        isUpcoming
          ? 'bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800'
          : 'bg-white dark:bg-gray-800'
      }`}
    >
      <div className="flex items-start justify-between">
        <div className="flex items-start">
          <div className={`p-3 rounded-full mr-3 ${
            reminder.type === 'birthday'
              ? 'bg-pink-100 dark:bg-pink-900/30 text-pink-600 dark:text-pink-400'
              : 'bg-amber-100 dark:bg-amber-900/30 text-amber-600 dark:text-amber-400'
          }`}>
            {reminder.type === 'birthday' ? <FaBirthdayCake size={20} /> : <FaCalendarAlt size={20} />}
          </div>
          
          <div>
            <h3 className="text-lg font-medium text-gray-900 dark:text-white">{reminder.title}</h3>
            <div className="flex items-center text-sm text-gray-700 dark:text-gray-300">
              <FaCalendarCheck className="mr-1" /> {formattedDate}
              {reminder.repeat === 'yearly' && (
                <span className="ml-2 text-xs px-2 py-0.5 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 rounded-full">
                  Yearly
                </span>
              )}
            </div>
            {reminder.note && (
              <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">{reminder.note}</p>
            )}
          </div>
        </div>
        
        <div className="flex flex-col items-end">
          <div className="flex space-x-1">
            <button
              onClick={() => onEdit(reminder)}
              className="p-1 text-gray-500 hover:text-blue-500 dark:text-gray-400 dark:hover:text-blue-400"
            >
              <FaEdit size={16} />
            </button>
            <button
              onClick={() => onDelete(reminder.id)}
              className="p-1 text-gray-500 hover:text-red-500 dark:text-gray-400 dark:hover:text-red-400"
            >
              <FaTrash size={16} />
            </button>
          </div>
          
          <div className={`mt-1 text-sm font-semibold rounded-full px-2 py-0.5 ${
            daysUntil === 0
              ? 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400'
              : daysUntil <= 7
                ? 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400'
                : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300'
          }`}>
            {isUpcoming && <FaBell className="inline mr-1" size={12} />} {dateDescription}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default RemindersPage; 