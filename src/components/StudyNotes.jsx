import React, { useState, useEffect } from 'react';
import { FaPlus, FaPencilAlt, FaTrash, FaCheck, FaTimes, FaStar, FaSearch, FaFilter } from 'react-icons/fa';
import { useStore } from '../store/store';

// Custom date formatter function to avoid date-fns dependency
const formatDate = (date) => {
  if (!date) return '';
  
  const now = new Date();
  const noteDate = new Date(date);
  const diffTime = Math.abs(now - noteDate);
  const diffMinutes = Math.floor(diffTime / (1000 * 60));
  const diffHours = Math.floor(diffTime / (1000 * 60 * 60));
  const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
  
  if (diffMinutes < 1) return 'just now';
  if (diffMinutes < 60) return `${diffMinutes} minute${diffMinutes !== 1 ? 's' : ''} ago`;
  if (diffHours < 24) return `${diffHours} hour${diffHours !== 1 ? 's' : ''} ago`;
  if (diffDays < 7) return `${diffDays} day${diffDays !== 1 ? 's' : ''} ago`;
  
  return noteDate.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  });
};

const StudyNotes = ({ selectedSubject }) => {
  const { notes, addNote, editNote, deleteNote, toggleNoteImportance } = useStore();
  const [newNote, setNewNote] = useState('');
  const [isAdding, setIsAdding] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [editValue, setEditValue] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [filter, setFilter] = useState('all'); // all, important

  // Filter notes based on selected subject, search query, and filter
  const filteredNotes = notes
    .filter(note => 
      (!selectedSubject || note.subjectId === selectedSubject.id) &&
      (searchQuery === '' || note.content.toLowerCase().includes(searchQuery.toLowerCase())) &&
      (filter === 'all' || (filter === 'important' && note.important))
    )
    .sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));

  const handleAddNote = () => {
    if (newNote.trim()) {
      addNote({
        content: newNote,
        subjectId: selectedSubject?.id || null,
        important: false,
        timestamp: new Date().toISOString()
      });
      setNewNote('');
      setIsAdding(false);
    }
  };

  const handleEditSubmit = (id) => {
    if (editValue.trim()) {
      editNote(id, editValue);
      setEditingId(null);
    }
  };

  const startEdit = (note) => {
    setEditingId(note.id);
    setEditValue(note.content);
  };

  useEffect(() => {
    // Reset search and filter when selected subject changes
    setSearchQuery('');
    setFilter('all');
  }, [selectedSubject]);

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-gray-800 dark:text-white">
          {selectedSubject ? `Notes: ${selectedSubject.name}` : 'All Notes'}
        </h2>
        
        {!isAdding ? (
          <button
            onClick={() => setIsAdding(true)}
            className={`text-sm flex items-center px-3 py-1 bg-indigo-50 hover:bg-indigo-100 text-indigo-600 rounded-md dark:bg-indigo-900/30 dark:hover:bg-indigo-800/50 dark:text-indigo-400 ${!selectedSubject && 'opacity-50 cursor-not-allowed'}`}
            disabled={!selectedSubject}
          >
            <FaPlus className="mr-1" /> Add Note
          </button>
        ) : (
          <div className="flex items-center">
            <button
              onClick={() => setIsAdding(false)}
              className="ml-1 px-2 py-1 bg-gray-200 text-gray-600 rounded-md hover:bg-gray-300 dark:bg-gray-700 dark:text-gray-300 dark:hover:bg-gray-600"
            >
              <FaTimes />
            </button>
          </div>
        )}
      </div>
      
      {isAdding && (
        <div className="mb-4">
          <textarea
            value={newNote}
            onChange={(e) => setNewNote(e.target.value)}
            placeholder="Enter your note here..."
            className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-1 focus:ring-indigo-500 dark:bg-gray-700 dark:text-white"
            rows={3}
            autoFocus
          />
          <div className="flex justify-end mt-2">
            <button
              onClick={handleAddNote}
              className="px-3 py-1 bg-indigo-500 text-white rounded-md hover:bg-indigo-600 dark:bg-indigo-600 dark:hover:bg-indigo-700"
            >
              Save Note
            </button>
          </div>
        </div>
      )}
      
      {/* Search and filter */}
      <div className="flex flex-wrap gap-2 mb-4">
        <div className="relative flex-grow max-w-xs">
          <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search notes..."
            className="w-full pl-9 pr-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-1 focus:ring-indigo-500 dark:bg-gray-700 dark:text-white"
          />
        </div>
        
        <div className="flex">
          <button
            onClick={() => setFilter('all')}
            className={`px-3 py-2 rounded-l-md border ${
              filter === 'all' 
                ? 'bg-indigo-500 text-white border-indigo-500' 
                : 'bg-white dark:bg-gray-700 text-gray-700 dark:text-gray-300 border-gray-300 dark:border-gray-600'
            }`}
          >
            All
          </button>
          <button
            onClick={() => setFilter('important')}
            className={`px-3 py-2 rounded-r-md border-t border-b border-r ${
              filter === 'important' 
                ? 'bg-indigo-500 text-white border-indigo-500' 
                : 'bg-white dark:bg-gray-700 text-gray-700 dark:text-gray-300 border-gray-300 dark:border-gray-600'
            }`}
          >
            <FaStar className="inline-block mr-1 text-xs" /> Important
          </button>
        </div>
      </div>
      
      {filteredNotes.length === 0 ? (
        <div className="text-center py-8 text-gray-500 dark:text-gray-400">
          {selectedSubject 
            ? 'No notes for this subject yet. Add your first note!'
            : 'No notes found. Select a subject and add your first note!'}
        </div>
      ) : (
        <div className="space-y-3">
          {filteredNotes.map((note) => (
            <div
              key={note.id}
              className="p-3 rounded-lg bg-gray-50 dark:bg-gray-700/50 border border-gray-200 dark:border-gray-700"
            >
              {editingId === note.id ? (
                <div className="flex flex-col">
                  <textarea
                    value={editValue}
                    onChange={(e) => setEditValue(e.target.value)}
                    className="w-full p-2 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-1 focus:ring-indigo-500 dark:bg-gray-700 dark:text-white"
                    rows={3}
                    autoFocus
                  />
                  <div className="flex justify-end mt-2 space-x-2">
                    <button
                      onClick={() => setEditingId(null)}
                      className="px-2 py-1 bg-gray-200 text-gray-600 rounded-md hover:bg-gray-300 dark:bg-gray-700 dark:text-gray-300 dark:hover:bg-gray-600"
                    >
                      Cancel
                    </button>
                    <button
                      onClick={() => handleEditSubmit(note.id)}
                      className="px-2 py-1 bg-green-500 text-white rounded-md hover:bg-green-600"
                    >
                      Save
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  <div className="flex justify-between items-start mb-2">
                    <div className="flex items-center">
                      <button
                        onClick={() => toggleNoteImportance(note.id)}
                        className={`mr-2 ${note.important ? 'text-amber-500' : 'text-gray-400 hover:text-amber-500'}`}
                      >
                        <FaStar />
                      </button>
                      <span className="text-xs text-gray-500 dark:text-gray-400">
                        {formatDate(note.timestamp)}
                      </span>
                    </div>
                    <div className="flex space-x-1">
                      <button
                        onClick={() => startEdit(note)}
                        className="p-1 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300"
                      >
                        <FaPencilAlt size={14} />
                      </button>
                      <button
                        onClick={() => deleteNote(note.id)}
                        className="p-1 text-red-500 hover:text-red-700 dark:text-red-400 dark:hover:text-red-300"
                      >
                        <FaTrash size={14} />
                      </button>
                    </div>
                  </div>
                  <p className="text-gray-800 dark:text-gray-200 whitespace-pre-wrap">{note.content}</p>
                </>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default StudyNotes; 