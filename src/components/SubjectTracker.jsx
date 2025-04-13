import React, { useState, useEffect } from 'react';
import { FaPlus, FaPencilAlt, FaTrash, FaCheck, FaTimes, FaBook, FaStopCircle, FaClock } from 'react-icons/fa';
import { useStore } from '../store/store';

const SubjectTracker = ({ selectedSubject, setSelectedSubject }) => {
  const { 
    subjects, 
    addSubject, 
    editSubject, 
    deleteSubject, 
    activeStudySession,
    studySessionStartTime,
    studySessionGoal,
    startStudySession,
    stopStudySession,
    getStudySessionElapsedTime
  } = useStore();
  
  const [newSubject, setNewSubject] = useState('');
  const [isAdding, setIsAdding] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [editValue, setEditValue] = useState('');
  const [isSettingStudyTime, setIsSettingStudyTime] = useState(false);
  const [studyTimeGoal, setStudyTimeGoal] = useState(25);
  const [tempSubject, setTempSubject] = useState(null);
  const [elapsedTime, setElapsedTime] = useState(0);

  // Update elapsed time from the global timer
  useEffect(() => {
    const updateElapsedTime = () => {
      if (activeStudySession) {
        setElapsedTime(getStudySessionElapsedTime());
      }
    };
    
    // Initial update
    updateElapsedTime();
    
    // Update on timer tick
    const handleTimerTick = () => {
      updateElapsedTime();
    };
    
    window.addEventListener('study-timer-tick', handleTimerTick);
    
    // Also handle session end event
    const handleSessionEnd = () => {
      setElapsedTime(0);
    };
    
    window.addEventListener('study-session-ended', handleSessionEnd);
    
    return () => {
      window.removeEventListener('study-timer-tick', handleTimerTick);
      window.removeEventListener('study-session-ended', handleSessionEnd);
    };
  }, [activeStudySession, getStudySessionElapsedTime]);

  const handleAddSubject = () => {
    if (newSubject.trim()) {
      addSubject(newSubject);
      setNewSubject('');
      setIsAdding(false);
    }
  };

  const handleEditSubmit = (id) => {
    if (editValue.trim()) {
      editSubject(id, editValue);
      setEditingId(null);
    }
  };

  const startEdit = (subject) => {
    setEditingId(subject.id);
    setEditValue(subject.name);
  };

  const handleDelete = (id) => {
    deleteSubject(id);
    if (selectedSubject && selectedSubject.id === id) {
      setSelectedSubject(null);
    }
    // Stop studying if this subject is being studied
    if (activeStudySession && activeStudySession.id === id) {
      stopStudySession();
    }
  };

  const handleSelectSubject = (subject) => {
    setSelectedSubject(subject);
  };

  // Show time setting modal
  const showTimeSettingModal = (subject) => {
    setTempSubject(subject);
    setIsSettingStudyTime(true);
  };

  // Start study session with the selected subject
  const handleStartStudy = (subject, customTimeGoal = studyTimeGoal) => {
    setSelectedSubject(subject);
    startStudySession(subject, customTimeGoal);
    
    // Reset modal state
    setIsSettingStudyTime(false);
    setTempSubject(null);
  };
  
  // Format seconds into MM:SS
  const formatTime = (seconds) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes.toString().padStart(2, '0')}:${remainingSeconds.toString().padStart(2, '0')}`;
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-gray-800 dark:text-white">Study Subjects</h2>
        
        {!isAdding ? (
          <button
            onClick={() => setIsAdding(true)}
            className="text-sm flex items-center px-3 py-1 bg-indigo-50 hover:bg-indigo-100 text-indigo-600 rounded-md dark:bg-indigo-900/30 dark:hover:bg-indigo-800/50 dark:text-indigo-400"
          >
            <FaPlus className="mr-1" /> Add Subject
          </button>
        ) : (
          <div className="flex items-center">
            <input
              type="text"
              value={newSubject}
              onChange={(e) => setNewSubject(e.target.value)}
              placeholder="Subject name"
              className="text-sm border border-gray-300 dark:border-gray-600 rounded-l-md px-3 py-1 focus:outline-none focus:ring-1 focus:ring-indigo-500 dark:bg-gray-700 dark:text-white"
              autoFocus
            />
            <button
              onClick={handleAddSubject}
              className="px-2 py-1 bg-indigo-500 text-white rounded-tr-md rounded-br-md hover:bg-indigo-600 dark:bg-indigo-600 dark:hover:bg-indigo-700"
            >
              <FaCheck />
            </button>
            <button
              onClick={() => setIsAdding(false)}
              className="ml-1 px-2 py-1 bg-gray-200 text-gray-600 rounded-md hover:bg-gray-300 dark:bg-gray-700 dark:text-gray-300 dark:hover:bg-gray-600"
            >
              <FaTimes />
            </button>
          </div>
        )}
      </div>
      
      {/* Study Time Setting Modal */}
      {isSettingStudyTime && tempSubject && (
        <div className="mb-4 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-800">
          <div className="font-medium text-gray-800 dark:text-white mb-2 flex items-center">
            <FaClock className="mr-2 text-blue-500" />
            Set study time for {tempSubject.name}
          </div>
          <div className="flex items-center mb-3">
            <input
              type="range"
              min="5"
              max="120"
              step="5"
              value={studyTimeGoal}
              onChange={(e) => setStudyTimeGoal(parseInt(e.target.value))}
              className="flex-grow mr-3"
            />
            <div className="text-lg font-semibold text-blue-600 dark:text-blue-400 w-20 text-center">
              {studyTimeGoal} min
            </div>
          </div>
          <div className="flex justify-end space-x-2">
            <button
              onClick={() => setIsSettingStudyTime(false)}
              className="px-3 py-1 bg-gray-200 text-gray-700 rounded hover:bg-gray-300 dark:bg-gray-700 dark:text-gray-300 dark:hover:bg-gray-600"
            >
              Cancel
            </button>
            <button
              onClick={() => handleStartStudy(tempSubject, studyTimeGoal)}
              className="px-3 py-1 bg-green-500 text-white rounded hover:bg-green-600 flex items-center"
            >
              <FaBook className="mr-1" /> Start studying
            </button>
          </div>
        </div>
      )}
      
      {/* Active Study Session Banner */}
      {activeStudySession && (
        <div className="mb-4 p-3 bg-green-100 dark:bg-green-900/30 rounded-lg text-green-800 dark:text-green-300 flex items-center justify-between">
          <div>
            <div className="font-medium">Currently studying:</div>
            <div className="text-lg">{activeStudySession.name}</div>
            <div className="text-sm mt-1">
              Time: {formatTime(elapsedTime)} / Goal: {studySessionGoal} min
            </div>
          </div>
          <button
            onClick={stopStudySession}
            className="px-2 py-1 bg-red-500 text-white text-xs rounded-md hover:bg-red-600 flex items-center"
          >
            <FaStopCircle className="mr-1" /> Stop
          </button>
        </div>
      )}

      {subjects.length === 0 ? (
        <div className="text-center py-8 text-gray-500 dark:text-gray-400">
          No subjects added yet. Add your first study subject!
        </div>
      ) : (
        <div className="space-y-2">
          {subjects.map((subject) => (
            <div
              key={subject.id}
              className={`p-3 rounded-lg transition flex items-center justify-between ${
                selectedSubject && selectedSubject.id === subject.id
                  ? 'bg-indigo-50 dark:bg-indigo-900/30 border-l-4 border-indigo-500'
                  : 'bg-gray-50 dark:bg-gray-700/50 hover:bg-gray-100 dark:hover:bg-gray-700'
              }`}
            >
              {editingId === subject.id ? (
                <div className="flex items-center flex-grow">
                  <input
                    type="text"
                    value={editValue}
                    onChange={(e) => setEditValue(e.target.value)}
                    className="flex-grow px-2 py-1 text-sm border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-1 focus:ring-indigo-500 dark:bg-gray-700 dark:text-white"
                    autoFocus
                  />
                  <button
                    onClick={() => handleEditSubmit(subject.id)}
                    className="ml-2 p-1 bg-green-500 text-white rounded-md hover:bg-green-600"
                  >
                    <FaCheck size={12} />
                  </button>
                  <button
                    onClick={() => setEditingId(null)}
                    className="ml-1 p-1 bg-gray-200 text-gray-600 rounded-md hover:bg-gray-300 dark:bg-gray-700 dark:text-gray-300 dark:hover:bg-gray-600"
                  >
                    <FaTimes size={12} />
                  </button>
                </div>
              ) : (
                <>
                  <div
                    className="flex-grow cursor-pointer"
                    onClick={() => handleSelectSubject(subject)}
                  >
                    <div className="font-medium text-gray-800 dark:text-white">{subject.name}</div>
                    <div className="text-xs text-gray-500 dark:text-gray-400">
                      {subject.totalMinutes} minutes studied
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    {activeStudySession && activeStudySession.id === subject.id ? (
                      <button
                        onClick={stopStudySession}
                        className="px-2 py-1 bg-red-500 text-white text-xs rounded-md hover:bg-red-600 flex items-center"
                      >
                        <FaStopCircle className="mr-1" /> Stop
                      </button>
                    ) : (
                      <button
                        onClick={() => showTimeSettingModal(subject)}
                        className="px-2 py-1 bg-green-500 text-white text-xs rounded-md hover:bg-green-600 flex items-center"
                      >
                        <FaBook className="mr-1" /> Study
                      </button>
                    )}
                    <button
                      onClick={() => startEdit(subject)}
                      className="p-1 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300"
                    >
                      <FaPencilAlt size={14} />
                    </button>
                    <button
                      onClick={() => handleDelete(subject.id)}
                      className="p-1 text-red-500 hover:text-red-700 dark:text-red-400 dark:hover:text-red-300"
                    >
                      <FaTrash size={14} />
                    </button>
                  </div>
                </>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default SubjectTracker; 