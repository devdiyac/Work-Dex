import { useState } from 'react';
import { motion } from 'framer-motion';
import { useStore } from '../store/store';
import Achievements from '../components/Achievements';
import { FaChartLine, FaClock, FaFire, FaCalendarDay, FaCheckDouble, FaTasks } from 'react-icons/fa';

const AchievementsPage = () => {
  const { stats } = useStore();
  const [selectedTab, setSelectedTab] = useState('achievements'); // 'achievements' or 'stats'
  
  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };
  
  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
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
          My Achievements
        </motion.h1>
        
        <motion.p 
          className="text-gray-600 dark:text-gray-400"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          Track your progress and earn rewards for your productivity.
        </motion.p>
      </div>
      
      {/* Tab Navigation */}
      <div className="mb-6">
        <div className="flex space-x-2 border-b border-gray-200 dark:border-gray-700">
          <TabButton 
            active={selectedTab === 'achievements'} 
            onClick={() => setSelectedTab('achievements')}
            label="Achievements"
            icon={<FaTasks />}
          />
          <TabButton 
            active={selectedTab === 'stats'} 
            onClick={() => setSelectedTab('stats')}
            label="Detailed Stats"
            icon={<FaChartLine />}
          />
        </div>
      </div>
      
      {/* Tab Content */}
      {selectedTab === 'achievements' ? (
        <Achievements stats={stats} />
      ) : (
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6"
        >
          <h2 className="text-xl font-bold text-gray-800 dark:text-white mb-6">
            Detailed Statistics
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Daily Stats */}
            <motion.div 
              variants={itemVariants}
              className="bg-gray-50 dark:bg-gray-700/30 p-5 rounded-lg"
            >
              <div className="flex items-center mb-4">
                <div className="p-2 rounded-full bg-blue-100 dark:bg-blue-900/30 mr-3">
                  <FaCalendarDay className="text-blue-500" />
                </div>
                <h3 className="text-lg font-medium text-gray-800 dark:text-white">
                  Daily Activity
                </h3>
              </div>
              
              <div className="space-y-4">
                <StatItem label="Current Streak" value={stats.streak} unit="days" />
                <StatItem label="Best Streak" value={9} unit="days" />
                <StatItem label="Average Tasks Per Day" value="3.5" unit="" />
                <StatItem label="Today's Completed Tasks" value={2} unit="" />
              </div>
            </motion.div>
            
            {/* Task Stats */}
            <motion.div 
              variants={itemVariants}
              className="bg-gray-50 dark:bg-gray-700/30 p-5 rounded-lg"
            >
              <div className="flex items-center mb-4">
                <div className="p-2 rounded-full bg-green-100 dark:bg-green-900/30 mr-3">
                  <FaCheckDouble className="text-green-500" />
                </div>
                <h3 className="text-lg font-medium text-gray-800 dark:text-white">
                  Task Completion
                </h3>
              </div>
              
              <div className="space-y-4">
                <StatItem label="Total Tasks Created" value={stats.tasksCreated} unit="" />
                <StatItem label="Total Completed" value={stats.tasksCompleted} unit="" />
                <StatItem 
                  label="Completion Rate" 
                  value={stats.tasksCreated ? Math.round((stats.tasksCompleted / stats.tasksCreated) * 100) : 0} 
                  unit="%"
                />
                <StatItem label="Tasks By Category" value="View" isLink />
              </div>
            </motion.div>
            
            {/* Focus Stats */}
            <motion.div 
              variants={itemVariants}
              className="bg-gray-50 dark:bg-gray-700/30 p-5 rounded-lg"
            >
              <div className="flex items-center mb-4">
                <div className="p-2 rounded-full bg-purple-100 dark:bg-purple-900/30 mr-3">
                  <FaClock className="text-purple-500" />
                </div>
                <h3 className="text-lg font-medium text-gray-800 dark:text-white">
                  Focus Time
                </h3>
              </div>
              
              <div className="space-y-4">
                <StatItem label="Total Study Time" value={stats.studyMinutes} unit="min" />
                <StatItem label="Pomodoro Focus Time" value={stats.focusMinutes || 100} unit="min" />
                <StatItem label="Pomodoro Sessions" value={stats.pomodoroSessions || 4} unit="" />
                <StatItem 
                  label="Focus Efficiency" 
                  value={stats.pomodoroSessions ? Math.round((stats.focusMinutes / (stats.pomodoroSessions * 25)) * 100) : 100} 
                  unit="%" 
                />
              </div>
            </motion.div>
            
            {/* Achievements Stats */}
            <motion.div 
              variants={itemVariants}
              className="bg-gray-50 dark:bg-gray-700/30 p-5 rounded-lg"
            >
              <div className="flex items-center mb-4">
                <div className="p-2 rounded-full bg-amber-100 dark:bg-amber-900/30 mr-3">
                  <FaFire className="text-amber-500" />
                </div>
                <h3 className="text-lg font-medium text-gray-800 dark:text-white">
                  Points & Level
                </h3>
              </div>
              
              <div className="space-y-4">
                <StatItem label="Current Level" value={stats.level} unit="" />
                <StatItem label="Total XP" value={stats.points} unit="pts" />
                <StatItem label="Next Level" value={50 + (stats.level * 50) - (stats.points % (50 + (stats.level * 50)))} unit="pts away" />
                <StatItem label="Badges Earned" value="6/12" unit="" />
              </div>
            </motion.div>
          </div>
          
          {/* Points History Chart (Placeholder) */}
          <motion.div 
            variants={itemVariants}
            className="mt-6 bg-gray-50 dark:bg-gray-700/30 p-5 rounded-lg"
          >
            <h3 className="text-lg font-medium text-gray-800 dark:text-white mb-4">
              Points History (Last 7 Days)
            </h3>
            
            <div className="h-48 flex items-end justify-between space-x-2">
              {[15, 25, 10, 30, 20, 40, 35].map((value, index) => (
                <div key={index} className="flex flex-col items-center flex-1">
                  <motion.div 
                    className="w-full bg-gradient-to-t from-blue-500 to-purple-600 rounded-t-sm"
                    initial={{ height: 0 }}
                    animate={{ height: `${value * 2.5}px` }}
                    transition={{ duration: 1, delay: 0.5 + (index * 0.05) }}
                  />
                  <div className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                    {['M', 'T', 'W', 'T', 'F', 'S', 'S'][index]}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      )}
    </div>
  );
};

const TabButton = ({ active, onClick, label, icon }) => {
  return (
    <button
      onClick={onClick}
      className={`flex items-center px-4 py-2 border-b-2 font-medium text-sm transition-colors ${
        active 
          ? 'border-blue-500 text-blue-600 dark:text-blue-400'
          : 'border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300 hover:border-gray-300 dark:hover:border-gray-600'
      }`}
    >
      <span className="mr-2">{icon}</span>
      {label}
    </button>
  );
};

const StatItem = ({ label, value, unit, isLink }) => {
  return (
    <div className="flex justify-between items-center">
      <span className="text-sm text-gray-600 dark:text-gray-400">{label}</span>
      {isLink ? (
        <button className="text-sm font-medium text-blue-500 dark:text-blue-400 hover:underline">
          {value}
        </button>
      ) : (
        <span className="text-sm font-medium text-gray-800 dark:text-white">
          {value} {unit}
        </span>
      )}
    </div>
  );
};

export default AchievementsPage; 