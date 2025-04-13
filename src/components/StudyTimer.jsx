import React, { useState, useEffect } from 'react';
import { FaPlay, FaPause, FaRedo } from 'react-icons/fa';

const StudyTimer = ({ onSessionComplete, selectedSubject }) => {
  const [minutes, setMinutes] = useState(25);
  const [seconds, setSeconds] = useState(0);
  const [isActive, setIsActive] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    let interval = null;
    
    if (isActive && !isPaused) {
      interval = setInterval(() => {
        if (seconds === 0) {
          if (minutes === 0) {
            clearInterval(interval);
            if (onSessionComplete) {
              onSessionComplete(25); // Pass the minutes completed
            } else {
              alert("Time's up! Great job studying!");
            }
            resetTimer();
          } else {
            setMinutes(minutes => minutes - 1);
            setSeconds(59);
          }
        } else {
          setSeconds(seconds => seconds - 1);
        }
      }, 1000);
    } else {
      clearInterval(interval);
    }
    
    return () => clearInterval(interval);
  }, [isActive, isPaused, minutes, seconds, onSessionComplete]);

  const startTimer = () => {
    if (isPaused) {
      setIsPaused(false);
    } else {
      setIsActive(true);
    }
  };

  const pauseTimer = () => {
    setIsPaused(true);
  };

  const resetTimer = () => {
    setIsActive(false);
    setIsPaused(false);
    setMinutes(25);
    setSeconds(0);
  };

  // Get a motivational message based on the selected subject
  const getMotivationalMessage = () => {
    if (!selectedSubject) {
      return "Ready to focus? Start the timer!";
    }
    
    const messages = [
      `Ready to focus on ${selectedSubject.name}?`,
      `Time to master ${selectedSubject.name}!`,
      `${selectedSubject.name} getting easier with each study session!`,
      `Every minute counts for ${selectedSubject.name}!`
    ];
    
    return messages[Math.floor(Math.random() * messages.length)];
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6">
      <h2 className="text-xl font-bold text-gray-800 dark:text-white mb-2">Pomodoro Timer</h2>
      
      <p className="text-gray-600 dark:text-gray-400 text-sm mb-6">
        {getMotivationalMessage()}
      </p>
      
      <div className="flex flex-col items-center">
        <div className="text-7xl font-bold text-gray-800 dark:text-white mb-8">
          {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
        </div>
        
        <div className="flex space-x-4">
          {!isActive || isPaused ? (
            <button 
              onClick={startTimer}
              className="w-14 h-14 bg-green-500 hover:bg-green-600 text-white rounded-full flex items-center justify-center shadow-md"
            >
              <FaPlay className="ml-1" />
            </button>
          ) : (
            <button 
              onClick={pauseTimer}
              className="w-14 h-14 bg-yellow-500 hover:bg-yellow-600 text-white rounded-full flex items-center justify-center shadow-md"
            >
              <FaPause />
            </button>
          )}
          
          <button 
            onClick={resetTimer}
            className="w-14 h-14 bg-gray-200 hover:bg-gray-300 dark:bg-gray-700 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-300 rounded-full flex items-center justify-center shadow-md"
          >
            <FaRedo />
          </button>
        </div>
        
        {selectedSubject && (
          <div className="mt-6 text-center">
            <div className="inline-block px-3 py-1 bg-indigo-100 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 rounded-full text-sm">
              Studying: {selectedSubject.name}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default StudyTimer; 