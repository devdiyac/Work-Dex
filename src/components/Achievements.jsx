import { motion } from 'framer-motion';
import { 
  FaStar, FaTrophy, FaFire, FaMedal, 
  FaRegClock, FaCheck, FaBolt, FaAward,
  FaCalendarCheck, FaListAlt, FaChartLine
} from 'react-icons/fa';

const Achievements = ({ stats = {} }) => {
  const { 
    points = 120, 
    streak = 5, 
    tasksCompleted = 28, 
    studyMinutes = 245,
    level = 3
  } = stats;
  
  // Calculate level progress
  const pointsToNextLevel = 50 + (level * 50);
  const levelProgress = (points % pointsToNextLevel) / pointsToNextLevel * 100;
  
  // Define badges
  const badges = [
    { 
      id: 'starter', 
      name: 'Getting Started', 
      icon: <FaStar className="text-yellow-400" />, 
      description: 'Complete your first task',
      achieved: tasksCompleted >= 1,
      value: '1 task'
    },
    { 
      id: 'productive', 
      name: 'Productivity Master', 
      icon: <FaCheck className="text-green-500" />, 
      description: 'Complete 10 tasks',
      achieved: tasksCompleted >= 10,
      value: `${tasksCompleted}/10`
    },
    { 
      id: 'focused', 
      name: 'Deep Focus', 
      icon: <FaBolt className="text-purple-500" />, 
      description: 'Study for over 60 minutes',
      achieved: studyMinutes >= 60,
      value: `${studyMinutes}/60`
    },
    { 
      id: 'streak', 
      name: 'On Fire', 
      icon: <FaFire className="text-red-500" />, 
      description: 'Maintain a 3-day streak',
      achieved: streak >= 3,
      value: `${streak}/3`
    },
    { 
      id: 'champion', 
      name: 'Task Champion', 
      icon: <FaTrophy className="text-amber-500" />, 
      description: 'Complete 25 tasks',
      achieved: tasksCompleted >= 25,
      value: `${tasksCompleted}/25`
    },
    { 
      id: 'focus-master', 
      name: 'Focus Master', 
      icon: <FaRegClock className="text-blue-500" />, 
      description: 'Study for over 120 minutes',
      achieved: studyMinutes >= 120,
      value: `${studyMinutes}/120`
    }
  ];
  
  // Calculate badges progress
  const achievedBadges = badges.filter(badge => badge.achieved).length;
  const badgeProgress = (achievedBadges / badges.length) * 100;
  
  return (
    <div className="p-6 bg-white dark:bg-gray-800 rounded-xl shadow-lg">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-gray-800 dark:text-white">
          Your Achievements
        </h2>
        <div className="flex items-center px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 rounded-full text-sm">
          <FaStar className="mr-1" /> {points} points
        </div>
      </div>
      
      {/* Level Progress */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center">
            <div className="flex items-center justify-center w-8 h-8 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 text-white font-bold">
              {level}
            </div>
            <span className="ml-2 text-gray-700 dark:text-gray-300">Level {level}</span>
          </div>
          <span className="text-sm text-gray-600 dark:text-gray-400">
            {points % pointsToNextLevel}/{pointsToNextLevel} XP to Level {level + 1}
          </span>
        </div>
        <div className="w-full h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
          <motion.div 
            className="h-full bg-gradient-to-r from-blue-500 to-purple-600"
            initial={{ width: 0 }}
            animate={{ width: `${levelProgress}%` }}
            transition={{ duration: 1 }}
          />
        </div>
      </div>
      
      {/* Stats Cards */}
      <div className="grid grid-cols-3 gap-4 mb-8">
        <StatCard 
          icon={<FaFire className="text-red-500" />} 
          value={streak} 
          label="Day Streak" 
        />
        <StatCard 
          icon={<FaCheck className="text-green-500" />} 
          value={tasksCompleted} 
          label="Tasks Done" 
        />
        <StatCard 
          icon={<FaRegClock className="text-blue-500" />} 
          value={studyMinutes} 
          label="Study Minutes" 
        />
      </div>
      
      {/* Badges */}
      <div className="mb-4">
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-md font-medium text-gray-800 dark:text-white">
            Badges Earned
          </h3>
          <span className="text-sm text-gray-600 dark:text-gray-400">
            {achievedBadges}/{badges.length}
          </span>
        </div>
        <div className="w-full h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden mb-6">
          <motion.div 
            className="h-full bg-gradient-to-r from-amber-400 to-amber-600"
            initial={{ width: 0 }}
            animate={{ width: `${badgeProgress}%` }}
            transition={{ duration: 1 }}
          />
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {badges.map((badge) => (
            <BadgeCard 
              key={badge.id}
              name={badge.name}
              icon={badge.icon}
              description={badge.description}
              achieved={badge.achieved}
              value={badge.value}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

const StatCard = ({ icon, value, label }) => {
  return (
    <div className="bg-gray-50 dark:bg-gray-700/30 p-4 rounded-lg flex flex-col items-center">
      <div className="p-2 rounded-full bg-white dark:bg-gray-800 shadow-sm mb-2">
        {icon}
      </div>
      <div className="text-xl font-bold text-gray-800 dark:text-white">
        {value}
      </div>
      <div className="text-xs text-gray-600 dark:text-gray-400">
        {label}
      </div>
    </div>
  );
};

const BadgeCard = ({ name, icon, description, achieved, value }) => {
  return (
    <motion.div 
      whileHover={{ scale: 1.03 }}
      className={`p-3 rounded-lg border ${
        achieved 
          ? 'border-amber-300 bg-gradient-to-r from-amber-50 to-amber-100 dark:from-amber-900/20 dark:to-amber-800/10' 
          : 'border-gray-200 bg-gray-50 dark:border-gray-700 dark:bg-gray-800/30'
      }`}
    >
      <div className="flex items-start">
        <div className={`p-2 rounded-full ${
          achieved 
            ? 'bg-white dark:bg-gray-800 shadow-sm' 
            : 'bg-gray-200 dark:bg-gray-700'
        }`}>
          {achieved ? icon : <FaAward className="text-gray-400" />}
        </div>
        <div className="ml-3">
          <h4 className={`text-sm font-medium ${
            achieved 
              ? 'text-gray-900 dark:text-white' 
              : 'text-gray-500 dark:text-gray-400'
          }`}>
            {name}
          </h4>
          <p className="text-xs text-gray-500 dark:text-gray-400">
            {description}
          </p>
          <div className={`mt-1 text-xs font-medium ${
            achieved 
              ? 'text-amber-600 dark:text-amber-400' 
              : 'text-gray-400 dark:text-gray-500'
          }`}>
            {value}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default Achievements; 