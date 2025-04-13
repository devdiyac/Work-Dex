import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaPlay, FaPause, FaRedo, FaTrophy } from 'react-icons/fa';
import { useStore } from '../store/store';

const PomodoroPage = () => {
  // Get the store function to update focus time
  const { addFocusTime, stats } = useStore();
  
  // Timer states
  const [minutes, setMinutes] = useState(25);
  const [seconds, setSeconds] = useState(0);
  const [isActive, setIsActive] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [timerMode, setTimerMode] = useState('pomodoro'); // 'pomodoro', 'shortBreak', 'longBreak'
  const [progress, setProgress] = useState(100); // Progress for the circular indicator
  const [showCompletionMessage, setShowCompletionMessage] = useState(false);
  const [lastSessionMinutes, setLastSessionMinutes] = useState(0);

  // Timer duration settings
  const timerDurations = {
    pomodoro: 25,
    shortBreak: 5,
    longBreak: 15
  };

  // Calculate total seconds for the current timer mode
  const calculateTotalSeconds = () => {
    return timerDurations[timerMode] * 60;
  };

  // Calculate current remaining seconds
  const calculateRemainingSeconds = () => {
    return minutes * 60 + seconds;
  };

  // Update progress bar
  useEffect(() => {
    const totalSeconds = calculateTotalSeconds();
    const remainingSeconds = calculateRemainingSeconds();
    const progressPercentage = (remainingSeconds / totalSeconds) * 100;
    setProgress(progressPercentage);
  }, [minutes, seconds]);

  // Effect for countdown logic
  useEffect(() => {
    let interval = null;
    
    if (isActive && !isPaused) {
      interval = setInterval(() => {
        if (seconds === 0) {
          if (minutes === 0) {
            clearInterval(interval);
            // Record the focus time when the timer completes
            const completedMinutes = timerDurations[timerMode];
            addFocusTime(completedMinutes, timerMode);
            setLastSessionMinutes(completedMinutes);
            setShowCompletionMessage(true);
            
            // Hide completion message after 5 seconds
            setTimeout(() => {
              setShowCompletionMessage(false);
            }, 5000);
            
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
  }, [isActive, isPaused, minutes, seconds, timerMode, addFocusTime]);

  // Timer control functions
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
    setMinutes(timerDurations[timerMode]);
    setSeconds(0);
    setProgress(100);
  };

  // Change timer mode
  const changeTimerMode = (mode) => {
    setTimerMode(mode);
    setIsActive(false);
    setIsPaused(false);
    setMinutes(timerDurations[mode]);
    setSeconds(0);
    setProgress(100);
  };

  // Calculate stroke dash array and offset for SVG circle
  const calculateCircleDashValues = () => {
    const circumference = 2 * Math.PI * 120; // Circle radius is 120
    const dashArray = circumference;
    const dashOffset = circumference * (1 - progress / 100);
    return { dashArray, dashOffset };
  };

  const { dashArray, dashOffset } = calculateCircleDashValues();

  // Add class to disable scrolling only for this page
  useEffect(() => {
    // Apply styling only to this component
    const pomodoroElement = document.getElementById('pomodoro-page-container');
    if (pomodoroElement) {
      pomodoroElement.classList.add('pomodoro-active');
    }
    
    return () => {
      if (pomodoroElement) {
        pomodoroElement.classList.remove('pomodoro-active');
      }
    };
  }, []);

  return (
    <motion.div 
      id="pomodoro-page-container"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="fixed inset-0 ml-16 pt-0 flex items-center justify-center overflow-hidden"
    >
      <div className="w-full max-w-md bg-blue-100 dark:bg-gray-800 rounded-xl shadow-lg p-6">
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold text-gray-800 dark:text-white">
            Pomodoro Timer
          </h1>
          <div className="flex items-center space-x-2 p-2 px-3 bg-blue-200 dark:bg-gray-700 rounded-full text-sm font-medium">
            <FaTrophy className="text-amber-500" />
            <span>{stats.focusMinutes || 100} min</span>
          </div>
        </div>

        {/* Completion message */}
        <AnimatePresence>
          {showCompletionMessage && (
            <motion.div 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="mb-4 p-3 bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300 rounded-lg flex items-center"
            >
              <FaTrophy className="mr-2 text-amber-500" />
              <div>
                <span className="font-medium">Great job! +{lastSessionMinutes} focus minutes added!</span>
                <div className="text-xs mt-1">Total focus time: {stats.focusMinutes} minutes ({stats.pomodoroSessions} sessions)</div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
        
        {/* Mode selector */}
        <div className="flex justify-center mb-8">
          <div className="bg-blue-100 dark:bg-gray-700 rounded-full p-1 flex">
            <button 
              onClick={() => changeTimerMode('pomodoro')}
              className={`px-4 py-2 rounded-full text-sm transition-all ${
                timerMode === 'pomodoro' 
                  ? 'bg-indigo-500 text-white shadow-md' 
                  : 'text-gray-700 dark:text-gray-300 hover:bg-blue-200 dark:hover:bg-gray-600'
              }`}
            >
              Pomodoro
            </button>
            <button 
              onClick={() => changeTimerMode('shortBreak')}
              className={`px-4 py-2 rounded-full text-sm transition-all ${
                timerMode === 'shortBreak' 
                  ? 'bg-green-500 text-white shadow-md' 
                  : 'text-gray-700 dark:text-gray-300 hover:bg-blue-200 dark:hover:bg-gray-600'
              }`}
            >
              Short Break
            </button>
            <button 
              onClick={() => changeTimerMode('longBreak')}
              className={`px-4 py-2 rounded-full text-sm transition-all ${
                timerMode === 'longBreak' 
                  ? 'bg-blue-500 text-white shadow-md' 
                  : 'text-gray-700 dark:text-gray-300 hover:bg-blue-200 dark:hover:bg-gray-600'
              }`}
            >
              Long Break
            </button>
          </div>
        </div>
        
        {/* Timer display with circular progress */}
        <div className="flex justify-center items-center my-4">
          <div className="relative h-56 w-56 flex items-center justify-center">
            {/* SVG Circle for progress */}
            <svg className="absolute top-0 left-0 h-full w-full -rotate-90" viewBox="0 0 256 256">
              {/* Background circle */}
              <circle 
                cx="128" 
                cy="128" 
                r="120" 
                fill="none" 
                strokeWidth="8" 
                className="stroke-blue-200 dark:stroke-gray-600" 
              />
              {/* Progress circle with glow effect - color changes based on timer mode */}
              <circle
                cx="128" 
                cy="128" 
                r="120" 
                fill="none" 
                strokeWidth="8" 
                strokeLinecap="round"
                strokeDasharray={dashArray}
                strokeDashoffset={dashOffset}
                className={`transition-all duration-700 ${
                  timerMode === 'pomodoro'
                    ? 'stroke-indigo-500 dark:stroke-indigo-400' 
                    : timerMode === 'shortBreak'
                    ? 'stroke-green-500 dark:stroke-green-400'
                    : 'stroke-blue-500 dark:stroke-blue-400'
                }`}
              />
            </svg>
            
            {/* Timer display */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-6xl font-bold text-gray-800 dark:text-white">
                {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
              </div>
            </div>
          </div>
        </div>
        
        {/* Control buttons */}
        <div className="flex justify-center space-x-6 mt-8">
          <button 
            onClick={isActive && !isPaused ? pauseTimer : startTimer}
            className="w-12 h-12 bg-indigo-500 hover:bg-indigo-600 text-white rounded-full flex items-center justify-center shadow-md transition-all"
            aria-label={isActive && !isPaused ? "Pause timer" : "Start timer"}
          >
            {isActive && !isPaused ? <FaPause /> : <FaPlay className="ml-1" />}
          </button>
          
          <button 
            onClick={resetTimer}
            className="w-12 h-12 bg-blue-100 dark:bg-gray-700 hover:bg-blue-200 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-300 rounded-full flex items-center justify-center shadow-md transition-all"
            aria-label="Reset timer"
          >
            <FaRedo />
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default PomodoroPage; 