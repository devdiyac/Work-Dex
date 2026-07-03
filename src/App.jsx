import { useEffect } from "react";
import { 
  BrowserRouter,
  Routes, 
  Route, 
  Navigate 
} from "react-router-dom";
import Layout from "./components/Layout.jsx";
import TasksPage from "./pages/TasksPage.jsx";
import StudyPage from "./pages/StudyPage.jsx";
import AchievementsPage from "./pages/AchievementsPage.jsx";
import SettingsPage from "./pages/SettingsPage.jsx";
import PomodoroPage from "./pages/PomodoroPage.jsx";
import RemindersPage from "./pages/RemindersPage.jsx";
import LoginPage from "./pages/LoginPage.jsx";
import RegisterPage from "./pages/RegisterPage.jsx";
import ProtectedRoute from "./components/ProtectedRoute.jsx";
import { useStore } from "./store/store";
import { initAudioContext } from './utils/soundUtils';
import "./App.css";

function App() {
  const { darkMode } = useStore();
  
  // Initialize AudioContext on first user interaction
  useEffect(() => {
    const initAudio = () => {
      initAudioContext();
      // Remove event listeners after first interaction
      document.removeEventListener('click', initAudio);
      document.removeEventListener('keydown', initAudio);
      document.removeEventListener('touchstart', initAudio);
    };
    
    // Add event listeners for common user interactions
    document.addEventListener('click', initAudio);
    document.addEventListener('keydown', initAudio);
    document.addEventListener('touchstart', initAudio);
    
    return () => {
      // Clean up event listeners
      document.removeEventListener('click', initAudio);
      document.removeEventListener('keydown', initAudio);
      document.removeEventListener('touchstart', initAudio);
    };
  }, []);
  
  // Handle dark mode
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
      document.body.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
      document.body.classList.remove("dark");
    }
  }, [darkMode]);

  return (
    <BrowserRouter>
      <Routes>
        {/* Authentication Routes */}
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />

        {/* Protected Dashboard Routes */}
        <Route path="/" element={
          <ProtectedRoute>
            <Layout />
          </ProtectedRoute>
        }>
          <Route index element={<TasksPage />} />
          <Route path="study" element={<StudyPage />} />
          <Route path="pomodoro" element={<PomodoroPage />} />
          <Route path="reminders" element={<RemindersPage />} />
          <Route path="achievements" element={<AchievementsPage />} />
          <Route path="settings" element={<SettingsPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;

