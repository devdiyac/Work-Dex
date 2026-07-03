import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaUser, FaLock, FaEye, FaEyeSlash, FaCoffee, FaArrowRight, FaCheckCircle, FaStar } from 'react-icons/fa';
import { useStore } from '../store/store';
import toast from 'react-hot-toast';

const RegisterPage = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const register = useStore((state) => state.register);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!username || !password || !confirmPassword) {
      toast.error('Please fill in all fields');
      return;
    }

    if (username.length < 3) {
      toast.error('Username must be at least 3 characters');
      return;
    }

    if (password.length < 6) {
      toast.error('Password must be at least 6 characters');
      return;
    }

    if (password !== confirmPassword) {
      toast.error('Passwords do not match');
      return;
    }

    setLoading(true);
    const result = await register(username, password);
    setLoading(false);

    if (result && result.success) {
      toast.success('Account created successfully!');
      navigate('/');
    } else {
      toast.error(result?.message || 'Registration failed');
    }
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-tr from-blue-100 via-indigo-50 to-purple-100 dark:from-gray-950 dark:via-slate-900 dark:to-gray-950 transition-colors duration-500 px-4">
      {/* Background decorative circles */}
      <motion.div 
        className="absolute w-72 h-72 rounded-full bg-gradient-to-r from-blue-400 to-indigo-500 opacity-20 dark:opacity-10 blur-3xl"
        animate={{ 
          x: [50, -50, 50],
          y: [50, -50, 50],
        }}
        transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
        style={{ top: '10%', right: '10%' }}
      />
      <motion.div 
        className="absolute w-96 h-96 rounded-full bg-gradient-to-r from-purple-400 to-pink-500 opacity-20 dark:opacity-10 blur-3xl"
        animate={{ 
          x: [-50, 50, -50],
          y: [-50, 50, -50],
        }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        style={{ bottom: '10%', left: '10%' }}
      />

      {/* Register Card */}
      <motion.div
        className="w-full max-w-md p-8 rounded-3xl backdrop-blur-md bg-white/40 dark:bg-slate-900/40 border border-white/30 dark:border-slate-800/30 shadow-2xl z-10"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, cubicBezier: [0.16, 1, 0.3, 1] }}
      >
        {/* Logo/Branding */}
        <div className="flex flex-col items-center mb-8">
          <motion.div 
            className="p-4 rounded-2xl bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg mb-3 relative cursor-default"
            whileHover={{ scale: 1.05, rotate: -5 }}
            animate={{ y: [0, -4, 0] }}
            transition={{ duration: 2.5, repeat: Infinity, repeatType: "reverse" }}
          >
            <FaCoffee size={28} />
            <motion.div 
              className="absolute -top-1 -right-1 text-yellow-300"
              animate={{ scale: [1, 1.3, 1] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              <FaStar size={10} />
            </motion.div>
          </motion.div>
          <h2 className="text-3xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-400 dark:to-purple-400 tracking-tight">
            Join WorkDex
          </h2>
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
            Create your account to save your customized todo lists & stats
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Username */}
          <div className="space-y-1.5">
            <label className="text-sm font-semibold text-gray-700 dark:text-gray-300 pl-1">
              Username
            </label>
            <div className="relative flex items-center">
              <FaUser className="absolute left-4 text-gray-400 dark:text-gray-500" />
              <input
                type="text"
                placeholder="Pick a username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full pl-11 pr-4 py-3 rounded-2xl bg-white/50 dark:bg-slate-900/50 border border-gray-200 dark:border-slate-800 text-gray-800 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all shadow-sm"
              />
            </div>
            {username && username.length < 3 && (
              <p className="text-xs text-red-500 pl-2">Min 3 characters required</p>
            )}
          </div>

          {/* Password */}
          <div className="space-y-1.5">
            <label className="text-sm font-semibold text-gray-700 dark:text-gray-300 pl-1">
              Password
            </label>
            <div className="relative flex items-center">
              <FaLock className="absolute left-4 text-gray-400 dark:text-gray-500" />
              <input
                type={showPassword ? 'text' : 'password'}
                placeholder="Choose a strong password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-11 pr-12 py-3 rounded-2xl bg-white/50 dark:bg-slate-900/50 border border-gray-200 dark:border-slate-800 text-gray-800 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all shadow-sm"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 text-gray-400 hover:text-gray-600 dark:hover:text-white transition-colors"
              >
                {showPassword ? <FaEyeSlash size={18} /> : <FaEye size={18} />}
              </button>
            </div>
            {password && password.length < 6 && (
              <p className="text-xs text-red-500 pl-2">Min 6 characters required</p>
            )}
          </div>

          {/* Confirm Password */}
          <div className="space-y-1.5">
            <label className="text-sm font-semibold text-gray-700 dark:text-gray-300 pl-1">
              Confirm Password
            </label>
            <div className="relative flex items-center">
              <FaLock className="absolute left-4 text-gray-400 dark:text-gray-500" />
              <input
                type={showPassword ? 'text' : 'password'}
                placeholder="Confirm your password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="w-full pl-11 pr-4 py-3 rounded-2xl bg-white/50 dark:bg-slate-900/50 border border-gray-200 dark:border-slate-800 text-gray-800 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all shadow-sm"
              />
            </div>
            {confirmPassword && password !== confirmPassword && (
              <p className="text-xs text-red-500 pl-2">Passwords do not match</p>
            )}
          </div>

          {/* Submit */}
          <motion.button
            type="submit"
            disabled={loading}
            className="relative w-full py-4 mt-2 rounded-2xl bg-gradient-to-r from-blue-500 to-purple-600 text-white font-bold shadow-lg overflow-hidden flex items-center justify-center space-x-2 group hover:shadow-xl transition-all"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            {loading ? (
              <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin" />
            ) : (
              <>
                <span>Create Account</span>
                <FaCheckCircle className="transform group-hover:scale-110 transition-transform" />
              </>
            )}
            
            {/* Glossy light effect */}
            <div className="absolute inset-0 w-full h-full bg-white/10 transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
          </motion.button>
        </form>

        {/* Navigation back to Login */}
        <div className="mt-8 text-center text-sm text-gray-600 dark:text-gray-400">
          Already have an account?{' '}
          <Link 
            to="/login" 
            className="font-bold text-blue-600 dark:text-blue-400 hover:underline inline-flex items-center"
          >
            Log In
          </Link>
        </div>
      </motion.div>
    </div>
  );
};

export default RegisterPage;
