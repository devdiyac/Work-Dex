import React, { useState, useEffect } from 'react';
import { useStore } from '../store/store';
import { FaChartBar, FaChartLine, FaChartPie, FaClock, FaCalendarAlt, FaBullseye, FaPlayCircle, FaStopCircle, FaCog, FaCheckCircle } from 'react-icons/fa';

const StudyAnalytics = ({ selectedSubject }) => {
  const { 
    stats, 
    subjects, 
    activeStudySession,
    studySessionStartTime,
    studySessionGoal,
    stopStudySession,
    getStudySessionElapsedTime,
    settings,
    updateDailyStudyGoal
  } = useStore();
  
  const [activeTab, setActiveTab] = useState('overview');
  const [elapsedTime, setElapsedTime] = useState(0);
  const [totalRealTimeStudied, setTotalRealTimeStudied] = useState(0);
  const [isSettingGoal, setIsSettingGoal] = useState(false);
  const [newDailyGoal, setNewDailyGoal] = useState(settings.dailyStudyGoal);
  const [completionMessage, setCompletionMessage] = useState(null);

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
    
    // Handle session end event
    const handleSessionEnd = (event) => {
      setElapsedTime(0);
      // Update total study time for real-time display
      const { minutesStudied } = event.detail;
      setTotalRealTimeStudied(prev => prev + minutesStudied);
    };
    
    window.addEventListener('study-session-ended', handleSessionEnd);
    
    // Handle goal reached event
    const handleGoalReached = (event) => {
      const { subject, goalMinutes } = event.detail;
      setCompletionMessage({
        subject: subject.name,
        time: goalMinutes,
        timestamp: new Date()
      });
      
      // Auto clear message after 10 seconds
      setTimeout(() => {
        setCompletionMessage(null);
      }, 10000);
    };
    
    window.addEventListener('study-goal-reached', handleGoalReached);
    
    return () => {
      window.removeEventListener('study-timer-tick', handleTimerTick);
      window.removeEventListener('study-session-ended', handleSessionEnd);
      window.removeEventListener('study-goal-reached', handleGoalReached);
    };
  }, [activeStudySession, getStudySessionElapsedTime]);

  // Calculate total study time
  useEffect(() => {
    const total = subjects.reduce((total, subject) => total + subject.totalMinutes, 0);
    setTotalRealTimeStudied(total);
  }, [subjects]);

  // Format seconds to MM:SS
  const formatTime = (seconds) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSecs = seconds % 60;
    return `${minutes.toString().padStart(2, '0')}:${remainingSecs.toString().padStart(2, '0')}`;
  };

  // Get current study duration in minutes (for progress display)
  const getCurrentStudyMinutes = () => {
    return Math.floor(elapsedTime / 60);
  };
  
  // Calculate percentage of goal completed
  const getGoalPercentage = () => {
    return Math.min(100, (getCurrentStudyMinutes() / studySessionGoal) * 100);
  };
  
  // Get time remaining in minutes and seconds
  const getTimeRemaining = () => {
    const totalGoalSeconds = studySessionGoal * 60;
    const remainingSeconds = Math.max(0, totalGoalSeconds - elapsedTime);
    return formatTime(remainingSeconds);
  };

  // Sample data for charts
  const subjectData = subjects.map((subject, index) => {
    // Create a color based on index
    const colors = [
      'from-blue-500 to-indigo-600',
      'from-green-500 to-emerald-600',
      'from-purple-500 to-pink-600',
      'from-yellow-500 to-amber-600'
    ];
    
    return {
      name: subject.name,
      minutes: subject.totalMinutes,
      sessions: Math.floor(subject.totalMinutes / 25) || 1,
      color: colors[index % colors.length],
      id: subject.id
    };
  });

  // Weekly study data - sample
  const weeklyData = [
    { day: 'Mon', minutes: 30 },
    { day: 'Tue', minutes: 45 },
    { day: 'Wed', minutes: 60 },
    { day: 'Thu', minutes: 20 },
    { day: 'Fri', minutes: 75 },
    { day: 'Sat', minutes: 90 },
    { day: 'Sun', minutes: 45 },
  ];

  // Find the max value for the graph
  const maxMinutes = Math.max(...weeklyData.map(d => d.minutes));

  // Calculate effective values for the charts
  const calculateSubjectPercentage = (minutes) => {
    return totalRealTimeStudied === 0 ? 0 : (minutes / totalRealTimeStudied) * 100;
  };

  // Handle goal setting
  const handleGoalSubmit = (e) => {
    e.preventDefault();
    const goalMinutes = parseInt(newDailyGoal);
    if (!isNaN(goalMinutes) && goalMinutes > 0) {
      updateDailyStudyGoal(goalMinutes);
      setIsSettingGoal(false);
    }
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center">
          <FaChartBar className="text-indigo-500 mr-2" />
          <h2 className="text-xl font-bold text-gray-800 dark:text-white">Study Analytics</h2>
        </div>
      </div>

      {/* Session Completion Message */}
      {completionMessage && (
        <div className="mb-6 p-4 bg-green-100 dark:bg-green-900/30 rounded-lg border border-green-200 dark:border-green-800">
          <div className="flex items-start">
            <FaCheckCircle className="text-green-500 mr-2 mt-0.5" />
            <div>
              <h3 className="font-medium text-green-800 dark:text-green-300">Study Session Complete!</h3>
              <p className="text-sm text-green-700 dark:text-green-400">
                You've completed {completionMessage.time} minutes of {completionMessage.subject}. 
                Great job! Your session has been recorded.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Active Study Timer */}
      {activeStudySession && (
        <div className="mb-6 p-4 bg-indigo-100 dark:bg-indigo-900/30 rounded-lg">
          <div className="flex justify-between items-center mb-2">
            <div>
              <div className="flex items-center text-indigo-600 dark:text-indigo-400">
                <FaPlayCircle className="mr-1" />
                <span className="text-sm font-medium">Study Timer</span>
              </div>
              <div className="font-medium text-gray-800 dark:text-white">{activeStudySession.name}</div>
            </div>
            <div className="text-right">
              <div className="text-3xl font-bold text-indigo-600 dark:text-indigo-400 font-mono">
                {formatTime(elapsedTime)}
              </div>
              <div className="text-xs text-gray-500 dark:text-gray-400">
                Remaining: {getTimeRemaining()}
              </div>
            </div>
          </div>
          <div className="h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
            <div 
              className="h-full bg-indigo-500 rounded-full transition-all duration-500"
              style={{ width: `${getGoalPercentage()}%` }}
            ></div>
          </div>
          <div className="mt-1 flex justify-between text-xs text-gray-500 dark:text-gray-400">
            <span>{getCurrentStudyMinutes()} min</span>
            <span>Goal: {studySessionGoal} min</span>
          </div>
          <div className="mt-2 flex justify-end">
            <button
              onClick={stopStudySession}
              className="px-3 py-1 bg-red-500 text-white text-xs rounded hover:bg-red-600 flex items-center"
            >
              <FaStopCircle className="mr-1" /> Stop Study
            </button>
          </div>
        </div>
      )}

      {/* Analytics Tabs */}
      <div className="flex border-b border-gray-200 dark:border-gray-700 mb-6">
        <button
          onClick={() => setActiveTab('overview')}
          className={`px-4 py-2 text-sm font-medium ${
            activeTab === 'overview'
              ? 'text-indigo-600 dark:text-indigo-400 border-b-2 border-indigo-500'
              : 'text-gray-600 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-300'
          }`}
        >
          Overview
        </button>
      </div>

      {/* Overview Tab */}
      {activeTab === 'overview' && (
        <div className="space-y-6">
          {/* Key metrics */}
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-gradient-to-r from-indigo-500 to-purple-600 p-4 rounded-lg text-white">
              <div className="flex justify-between items-start">
                <div>
                  <div className="text-sm opacity-80 mb-1">Total Study Time</div>
                  <div className="text-2xl font-bold">{totalRealTimeStudied} min</div>
                </div>
                <FaClock className="text-white text-xl opacity-80" />
              </div>
            </div>
            <div className="bg-gradient-to-r from-blue-500 to-cyan-600 p-4 rounded-lg text-white">
              <div className="flex justify-between items-start">
                <div>
                  <div className="text-sm opacity-80 mb-1">Study Sessions</div>
                  <div className="text-2xl font-bold">{stats.studySessionsCompleted || 0}</div>
                </div>
                <FaCalendarAlt className="text-white text-xl opacity-80" />
              </div>
            </div>
          </div>

          {/* Today's study status */}
          <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded-lg">
            <div className="flex justify-between items-center mb-3">
              <h3 className="font-medium text-gray-800 dark:text-white">Today's Study Goal</h3>
              <div className="flex items-center">
                <span className="text-sm bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-300 py-1 px-2 rounded mr-2">
                  {totalRealTimeStudied}/{settings.dailyStudyGoal} min
                </span>
                <button 
                  onClick={() => setIsSettingGoal(true)} 
                  className="text-gray-500 hover:text-indigo-500 dark:text-gray-400 dark:hover:text-indigo-400"
                  title="Set Daily Goal"
                >
                  <FaCog size={14} />
                </button>
              </div>
            </div>
            <div className="h-2 bg-gray-200 dark:bg-gray-600 rounded-full overflow-hidden">
              <div 
                className="h-full bg-blue-500 rounded-full" 
                style={{ width: `${Math.min(100, (totalRealTimeStudied / settings.dailyStudyGoal) * 100)}%` }}
              ></div>
            </div>

            {/* Daily Goal Setting Modal */}
            {isSettingGoal && (
              <div className="mt-3 p-3 border border-gray-200 dark:border-gray-600 rounded-lg">
                <form onSubmit={handleGoalSubmit} className="flex items-center space-x-2">
                  <label className="text-sm text-gray-700 dark:text-gray-300">
                    Set daily goal (minutes):
                  </label>
                  <input
                    type="number"
                    value={newDailyGoal}
                    onChange={(e) => setNewDailyGoal(e.target.value)}
                    min="1"
                    max="1440"
                    className="w-16 px-2 py-1 text-sm border border-gray-300 dark:border-gray-600 rounded bg-white dark:bg-gray-800 text-gray-800 dark:text-white"
                  />
                  <div className="flex space-x-1">
                    <button
                      type="submit"
                      className="px-2 py-1 bg-indigo-500 text-white text-xs rounded hover:bg-indigo-600"
                    >
                      Save
                    </button>
                    <button
                      type="button"
                      onClick={() => setIsSettingGoal(false)}
                      className="px-2 py-1 bg-gray-300 dark:bg-gray-600 text-gray-700 dark:text-gray-300 text-xs rounded hover:bg-gray-400 dark:hover:bg-gray-500"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              </div>
            )}
          </div>

          {/* Study distribution chart */}
          <div>
            <h3 className="font-medium text-gray-800 dark:text-white mb-3 flex items-center">
              <FaChartPie className="text-indigo-500 mr-2" />
              Subject Distribution
            </h3>
            <div className="space-y-3">
              {subjectData.map((subject, index) => (
                <div key={index}>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-gray-700 dark:text-gray-300">{subject.name}</span>
                    <span className="text-gray-700 dark:text-gray-300">
                      {subject.minutes} min ({calculateSubjectPercentage(subject.minutes).toFixed(0)}%)
                    </span>
                  </div>
                  <div className="h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                    <div
                      className={`h-full bg-gradient-to-r ${subject.color} rounded-full`}
                      style={{ width: `${calculateSubjectPercentage(subject.minutes)}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default StudyAnalytics; 