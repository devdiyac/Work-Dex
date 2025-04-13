import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useStore } from '../store/store';
import { FaChartBar, FaTrophy, FaBook, FaLightbulb } from 'react-icons/fa';
import SubjectTracker from '../components/SubjectTracker';
import StudyNotes from '../components/StudyNotes';
import StudyAnalytics from '../components/StudyAnalytics';

const StudyPage = () => {
  const { incrementStudySessionsCompleted, incrementTotalStudyMinutes } = useStore();
  const [showStats, setShowStats] = useState(false);
  const [showChallenges, setShowChallenges] = useState(false);
  const [showRewards, setShowRewards] = useState(false);
  const [selectedSubject, setSelectedSubject] = useState(null);
  
  const handleSessionComplete = (minutes) => {
    incrementStudySessionsCompleted();
    incrementTotalStudyMinutes(minutes);
    
    // Try to trigger confetti effect if available
    try {
      const canvas = document.getElementById('confetti-canvas');
      const confetti = require('canvas-confetti');
      
      if (canvas && confetti) {
        const myConfetti = confetti.create(canvas, {
          resize: true,
          useWorker: true
        });
        
        myConfetti({
          particleCount: 100,
          spread: 70,
          origin: { y: 0.6 }
        });
      }
    } catch (error) {
      console.log('Confetti effect not available');
    }
  };
  
  const studyTips = [
    "Break study sessions into 25-minute focused blocks",
    "Stay hydrated while studying",
    "Take short breaks between study sessions",
    "Review material within 24 hours to improve retention",
    "Try teaching the material to someone else to test understanding"
  ];
  
  const randomTip = studyTips[Math.floor(Math.random() * studyTips.length)];
  
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="container mx-auto p-4 max-w-6xl"
    >
      {/* Hidden canvas for confetti effect */}
      <canvas 
        id="confetti-canvas" 
        className="fixed inset-0 pointer-events-none z-50" 
        style={{ width: '100%', height: '100%' }}
      ></canvas>
      
      <h1 className="text-2xl font-bold text-gray-800 dark:text-white mb-6">
        Study Room
      </h1>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-6">
          {/* Subject Tracker */}
          <SubjectTracker 
            selectedSubject={selectedSubject}
            setSelectedSubject={setSelectedSubject}
          />
          
          {/* Study Notes */}
          <StudyNotes selectedSubject={selectedSubject} />
        </div>
        
        <div className="space-y-6">
          {/* Study Analytics Dashboard */}
          <StudyAnalytics
            selectedSubject={selectedSubject}
          />
          
          {/* Study Tip */}
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6">
            <div className="flex items-center mb-4">
              <FaLightbulb className="text-yellow-500 mr-2" />
              <h2 className="text-xl font-bold text-gray-800 dark:text-white">Study Tip</h2>
            </div>
            <p className="text-gray-600 dark:text-gray-300 italic">"{randomTip}"</p>
          </div>
          
          {/* Challenges Section */}
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center">
                <FaBook className="text-blue-500 mr-2" />
                <h2 className="text-xl font-bold text-gray-800 dark:text-white">Challenges</h2>
              </div>
              <button 
                onClick={() => setShowChallenges(!showChallenges)}
                className="text-sm text-blue-600 dark:text-blue-400 hover:underline"
              >
                {showChallenges ? 'Hide' : 'Show'}
              </button>
            </div>
            
            {showChallenges && (
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                  <div>
                    <div className="font-medium text-gray-800 dark:text-white">Complete 5 study sessions</div>
                    <div className="text-sm text-gray-500 dark:text-gray-400">2/5 completed</div>
                  </div>
                  <div className="w-12 h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                    <div className="h-full bg-blue-500 rounded-full" style={{ width: '40%' }}></div>
                  </div>
                </div>
                
                <div className="flex items-center justify-between p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                  <div>
                    <div className="font-medium text-gray-800 dark:text-white">Study for 120 minutes total</div>
                    <div className="text-sm text-gray-500 dark:text-gray-400">75/120 minutes</div>
                  </div>
                  <div className="w-12 h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                    <div className="h-full bg-blue-500 rounded-full" style={{ width: '62.5%' }}></div>
                  </div>
                </div>
              </div>
            )}
          </div>
          
          {/* Rewards Section */}
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center">
                <FaTrophy className="text-amber-500 mr-2" />
                <h2 className="text-xl font-bold text-gray-800 dark:text-white">Rewards</h2>
              </div>
              <button 
                onClick={() => setShowRewards(!showRewards)}
                className="text-sm text-amber-600 dark:text-amber-400 hover:underline"
              >
                {showRewards ? 'Hide' : 'Show'}
              </button>
            </div>
            
            {showRewards && (
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                <div className="flex flex-col items-center p-3 bg-amber-50 dark:bg-amber-900/20 rounded-lg">
                  <FaTrophy className="text-amber-500 text-xl mb-2" />
                  <div className="font-medium text-center text-gray-800 dark:text-white">Early Bird</div>
                  <div className="text-xs text-center text-gray-500 dark:text-gray-400">Complete a study session before 9AM</div>
                </div>
                
                <div className="flex flex-col items-center p-3 bg-gray-100 dark:bg-gray-700 rounded-lg opacity-50">
                  <FaTrophy className="text-gray-400 dark:text-gray-500 text-xl mb-2" />
                  <div className="font-medium text-center text-gray-500 dark:text-gray-400">Night Owl</div>
                  <div className="text-xs text-center text-gray-500 dark:text-gray-400">Complete a study session after 10PM</div>
                </div>
                
                <div className="flex flex-col items-center p-3 bg-gray-100 dark:bg-gray-700 rounded-lg opacity-50">
                  <FaTrophy className="text-gray-400 dark:text-gray-500 text-xl mb-2" />
                  <div className="font-medium text-center text-gray-500 dark:text-gray-400">Weekend Warrior</div>
                  <div className="text-xs text-center text-gray-500 dark:text-gray-400">Study for 2 hours on a weekend</div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default StudyPage; 