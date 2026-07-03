import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { playSound } from '../utils/soundUtils';
import api from '../utils/api';

// Create a helper to sync stats & settings
const syncStatsHelper = async (stats) => {
  try {
    await api.put('/user/stats', stats);
  } catch (e) {
    console.error('Failed to sync stats to database:', e);
  }
};

const syncSettingsHelper = async (settings) => {
  try {
    await api.put('/user/settings', settings);
  } catch (e) {
    console.error('Failed to sync settings to database:', e);
  }
};

export const useStore = create(
  persist(
    (set, get) => ({
      // Authentication state
      user: null,
      token: null,
      isAuthenticated: false,
      authLoading: true,

      // App data states
      darkMode: false,
      tasks: [],
      studySessions: [],
      subjects: [],
      notes: [],
      reminders: [],
      
      // Default Stats
      stats: {
        points: 0,
        streak: 0,
        tasksCompleted: 0,
        tasksCreated: 0,
        studyMinutes: 0,
        level: 1,
        lastCompletionDate: '',
        focusMinutes: 0,
        pomodoroSessions: 0,
        studySessionsCompleted: 0
      },

      // Default Settings
      settings: {
        darkMode: false,
        notificationsEnabled: true,
        soundsEnabled: true,
        dailyStudyGoal: 60,
      },

      // Helper methods for database synchronization
      syncStats: async () => {
        if (get().isAuthenticated) {
          await syncStatsHelper(get().stats);
        }
      },

      syncSettings: async () => {
        if (get().isAuthenticated) {
          await syncSettingsHelper(get().settings);
        }
      },

      // Auth actions
      initializeAuth: async () => {
        const token = localStorage.getItem('token');
        if (!token) {
          set({ isAuthenticated: false, authLoading: false });
          return;
        }
        try {
          const res = await api.get('/auth/me');
          if (res.data.success) {
            const { user, tasks, subjects, notes, studySessions, reminders } = res.data;
            set({
              user,
              token,
              isAuthenticated: true,
              authLoading: false,
              tasks: tasks.map(t => ({ ...t, id: t._id })),
              subjects: subjects.map(s => ({ ...s, id: s._id })),
              notes: notes.map(n => ({ ...n, id: n._id })),
              studySessions: studySessions.map(ss => ({ ...ss, id: ss._id })),
              reminders: reminders.map(r => ({ ...r, id: r._id })),
              stats: user.stats || get().stats,
              settings: user.settings || get().settings,
              darkMode: user.settings?.darkMode ?? get().darkMode
            });
          } else {
            localStorage.removeItem('token');
            set({ user: null, token: null, isAuthenticated: false, authLoading: false });
          }
        } catch (e) {
          console.error('Auth initialization failed:', e);
          localStorage.removeItem('token');
          set({ user: null, token: null, isAuthenticated: false, authLoading: false });
        }
      },

      login: async (username, password) => {
        set({ authLoading: true });
        try {
          const res = await api.post('/auth/login', { username, password });
          if (res.data.success) {
            const { token, user } = res.data;
            localStorage.setItem('token', token);
            set({
              token,
              user,
              isAuthenticated: true,
            });
            await get().initializeAuth();
            return { success: true };
          }
        } catch (e) {
          set({ authLoading: false });
          return { 
            success: false, 
            message: e.response?.data?.message || 'Login failed. Please check credentials.' 
          };
        }
      },

      register: async (username, password) => {
        set({ authLoading: true });
        try {
          const res = await api.post('/auth/register', { username, password });
          if (res.data.success) {
            const { token, user } = res.data;
            localStorage.setItem('token', token);
            set({
              token,
              user,
              isAuthenticated: true,
            });
            await get().initializeAuth();
            return { success: true };
          }
        } catch (e) {
          set({ authLoading: false });
          return { 
            success: false, 
            message: e.response?.data?.message || 'Registration failed.' 
          };
        }
      },

      logout: () => {
        localStorage.removeItem('token');
        if (window.studyTimerInterval) {
          clearInterval(window.studyTimerInterval);
          window.studyTimerInterval = null;
        }
        set({
          user: null,
          token: null,
          isAuthenticated: false,
          authLoading: false,
          tasks: [],
          subjects: [],
          notes: [],
          studySessions: [],
          reminders: [],
          stats: {
            points: 0,
            streak: 0,
            tasksCompleted: 0,
            tasksCreated: 0,
            studyMinutes: 0,
            level: 1,
            lastCompletionDate: '',
            focusMinutes: 0,
            pomodoroSessions: 0,
            studySessionsCompleted: 0
          },
          settings: {
            darkMode: false,
            notificationsEnabled: true,
            soundsEnabled: true,
            dailyStudyGoal: 60
          }
        });
      },

      // Dark Mode toggle
      toggleDarkMode: async () => {
        const nextMode = !get().darkMode;
        set({ darkMode: nextMode });
        if (get().isAuthenticated) {
          const newSettings = { ...get().settings, darkMode: nextMode };
          set({ settings: newSettings });
          await get().syncSettings();
        }
      },
      
      // Tasks actions
      addTask: async (task) => {
        try {
          const res = await api.post('/tasks', task);
          const newTask = { ...res.data.data, id: res.data.data._id };
          set(state => ({ 
            tasks: [...state.tasks, newTask],
            stats: {
              ...state.stats,
              tasksCreated: state.stats.tasksCreated + 1
            }
          }));
          await get().syncStats();
        } catch (e) {
          console.error('Failed to add task:', e);
        }
      },

      editTask: async (updatedTask) => {
        try {
          const res = await api.put(`/tasks/${updatedTask.id}`, updatedTask);
          const edited = { ...res.data.data, id: res.data.data._id };
          set(state => ({ 
            tasks: state.tasks.map(task => 
              task.id === updatedTask.id ? edited : task
            )
          }));
        } catch (e) {
          console.error('Failed to edit task:', e);
        }
      },

      deleteTask: async (taskId) => {
        try {
          await api.delete(`/tasks/${taskId}`);
          set(state => ({ 
            tasks: state.tasks.filter(task => task.id !== taskId)
          }));
        } catch (e) {
          console.error('Failed to delete task:', e);
        }
      },

      completeTask: async (taskId) => {
        const state = get();
        const task = state.tasks.find(t => t.id === taskId);
        if (!task) return;
        
        const isNowCompleted = !task.completed;
        const updatedStats = { ...state.stats };
        
        if (isNowCompleted) {
          updatedStats.tasksCompleted += 1;
          updatedStats.points += task.priority === 'high' ? 10 : 
                                 task.priority === 'medium' ? 5 : 3;
          
          playSound('taskComplete', state.settings.soundsEnabled);
          
          const today = new Date().toDateString();
          if (state.stats.lastCompletionDate !== today) {
            const yesterday = new Date();
            yesterday.setDate(yesterday.getDate() - 1);
            const yesterdayString = yesterday.toDateString();
            
            if (state.stats.lastCompletionDate === yesterdayString) {
              updatedStats.streak += 1;
            } else {
              updatedStats.streak = 1;
            }
            updatedStats.lastCompletionDate = today;
          }
        } else {
          updatedStats.tasksCompleted = Math.max(0, updatedStats.tasksCompleted - 1);
          updatedStats.points -= task.priority === 'high' ? 10 : 
                                task.priority === 'medium' ? 5 : 3;
        }
        
        try {
          const res = await api.put(`/tasks/${taskId}`, { completed: isNowCompleted });
          const updatedTask = { ...res.data.data, id: res.data.data._id };
          set({
            tasks: state.tasks.map(t => 
              t.id === taskId ? updatedTask : t
            ),
            stats: updatedStats
          });
          await get().syncStats();
        } catch (e) {
          console.error('Failed to toggle task completion:', e);
        }
      },
      
      // Study Sessions actions
      studySessions: [],
      addStudySession: async (session) => {
        try {
          const res = await api.post('/study/sessions', session);
          const newSession = { ...res.data.data, id: res.data.data._id };
          
          const state = get();
          const updatedStats = { ...state.stats };
          updatedStats.studyMinutes += session.duration;
          updatedStats.points += Math.floor(session.duration / 5);
          
          let updatedSubjects = [...state.subjects];
          if (session.subjectId) {
            const subject = state.subjects.find(s => s.id === session.subjectId);
            if (subject) {
              const newMin = subject.totalMinutes + session.duration;
              const subRes = await api.put(`/study/subjects/${session.subjectId}`, { 
                totalMinutes: newMin,
                lastStudied: new Date().toISOString()
              });
              const updatedSub = { ...subRes.data.data, id: subRes.data.data._id };
              updatedSubjects = state.subjects.map(s => s.id === session.subjectId ? updatedSub : s);
            }
          }
          
          set({
            studySessions: [...state.studySessions, newSession],
            subjects: updatedSubjects,
            stats: updatedStats
          });
          await get().syncStats();
        } catch (e) {
          console.error('Failed to add study session:', e);
        }
      },
      
      // Study Subjects actions
      addSubject: async (name) => {
        try {
          const res = await api.post('/study/subjects', { name });
          const newSubject = { ...res.data.data, id: res.data.data._id };
          set(state => ({
            subjects: [...state.subjects, newSubject]
          }));
        } catch (e) {
          console.error('Failed to add study subject:', e);
        }
      },

      editSubject: async (id, name) => {
        try {
          const res = await api.put(`/study/subjects/${id}`, { name });
          const updatedSubject = { ...res.data.data, id: res.data.data._id };
          set(state => ({
            subjects: state.subjects.map(subject => 
              subject.id === id ? updatedSubject : subject
            )
          }));
        } catch (e) {
          console.error('Failed to edit study subject:', e);
        }
      },

      deleteSubject: async (id) => {
        try {
          await api.delete(`/study/subjects/${id}`);
          set(state => ({
            subjects: state.subjects.filter(subject => subject.id !== id),
            notes: state.notes.filter(note => note.subjectId !== id)
          }));
        } catch (e) {
          console.error('Failed to delete study subject:', e);
        }
      },

      updateSubjectStudyTime: async (id, minutes) => {
        const state = get();
        const subject = state.subjects.find(s => s.id === id);
        if (!subject) return;
        
        try {
          const res = await api.put(`/study/subjects/${id}`, {
            totalMinutes: subject.totalMinutes + minutes,
            lastStudied: new Date().toISOString()
          });
          const updatedSubject = { ...res.data.data, id: res.data.data._id };
          set(state => ({
            subjects: state.subjects.map(sub => sub.id === id ? updatedSubject : sub)
          }));
        } catch (e) {
          console.error('Failed to update subject study time:', e);
        }
      },
      
      // Study Notes actions
      addNote: async (newNote) => {
        try {
          const res = await api.post('/study/notes', newNote);
          const note = { ...res.data.data, id: res.data.data._id };
          set(state => ({
            notes: [...state.notes, note]
          }));
        } catch (e) {
          console.error('Failed to add study note:', e);
        }
      },

      editNote: async (id, content) => {
        try {
          const res = await api.put(`/study/notes/${id}`, { content });
          const note = { ...res.data.data, id: res.data.data._id };
          set(state => ({
            notes: state.notes.map(n => 
              n.id === id ? note : n
            )
          }));
        } catch (e) {
          console.error('Failed to edit study note:', e);
        }
      },

      deleteNote: async (id) => {
        try {
          await api.delete(`/study/notes/${id}`);
          set(state => ({
            notes: state.notes.filter(note => note.id !== id)
          }));
        } catch (e) {
          console.error('Failed to delete study note:', e);
        }
      },

      toggleNoteImportance: async (id) => {
        try {
          const res = await api.put(`/study/notes/${id}/toggle-important`);
          const note = { ...res.data.data, id: res.data.data._id };
          set(state => ({
            notes: state.notes.map(n => 
              n.id === id ? note : n
            )
          }));
        } catch (e) {
          console.error('Failed to toggle note importance:', e);
        }
      },
      
      // Focus time logs
      addFocusTime: async (minutes, sessionType) => {
        const state = get();
        const isPomodoro = sessionType === 'pomodoro';
        const pointsEarned = isPomodoro ? Math.floor(minutes / 5) : 0;
        
        const updatedStats = {
          ...state.stats,
          focusMinutes: state.stats.focusMinutes + (isPomodoro ? minutes : 0),
          studyMinutes: state.stats.studyMinutes + (isPomodoro ? minutes : 0),
          pomodoroSessions: state.stats.pomodoroSessions + (isPomodoro ? 1 : 0),
          points: state.stats.points + pointsEarned,
        };
        
        updatedStats.level = Math.floor(updatedStats.points / (50 + 50 * state.stats.level)) + 1;
        
        set({ stats: updatedStats });
        await get().syncStats();
      },
      
      // Settings changes sync
      toggleNotifications: async () => {
        const state = get();
        const newSettings = {
          ...state.settings,
          notificationsEnabled: !state.settings.notificationsEnabled,
        };
        set({ settings: newSettings });
        await get().syncSettings();
      },

      toggleSounds: async () => {
        const state = get();
        const newSettings = {
          ...state.settings,
          soundsEnabled: !state.settings.soundsEnabled,
        };
        set({ settings: newSettings });
        await get().syncSettings();
      },

      updateDailyStudyGoal: async (minutes) => {
        const state = get();
        const newSettings = {
          ...state.settings,
          dailyStudyGoal: minutes,
        };
        set({ settings: newSettings });
        await get().syncSettings();
      },
      
      // Persistent Study Timer state
      activeStudySession: null,
      studySessionStartTime: null,
      studySessionGoal: 25,
      
      startStudySession: (subject, goalMinutes = 25) => set((state) => {
        const startTime = new Date();
        
        if (window.studyTimerInterval) {
          clearInterval(window.studyTimerInterval);
        }
        
        window.studyTimerInterval = setInterval(() => {
          const now = new Date();
          const seconds = Math.floor((now - startTime) / 1000);
          
          window.dispatchEvent(new CustomEvent('study-timer-tick', {
            detail: {
              subject,
              startTime,
              currentTime: now,
              timeGoal: goalMinutes,
              elapsedSeconds: seconds
            }
          }));
          
          const minutesElapsed = Math.floor(seconds / 60);
          if (minutesElapsed >= goalMinutes) {
            const currentState = get();
            
            window.dispatchEvent(new CustomEvent('study-goal-reached', {
              detail: {
                subject,
                startTime,
                goalMinutes
              }
            }));
            
            playSound('studyGoalComplete', currentState.settings.soundsEnabled);
            currentState.stopStudySession();
            
            set(state => ({
              stats: {
                ...state.stats,
                studySessionsCompleted: (state.stats.studySessionsCompleted || 0) + 1
              }
            }));
          }
        }, 1000);
        
        window.dispatchEvent(new CustomEvent('study-session-started', {
          detail: {
            subject,
            startTime,
            timeGoal: goalMinutes
          }
        }));
        
        return {
          activeStudySession: subject,
          studySessionStartTime: startTime,
          studySessionGoal: goalMinutes
        };
      }),
      
      stopStudySession: async () => {
        const state = get();
        if (!state.activeStudySession || !state.studySessionStartTime) {
          return;
        }
        
        if (window.studyTimerInterval) {
          clearInterval(window.studyTimerInterval);
          window.studyTimerInterval = null;
        }
        
        const endTime = new Date();
        const minutesStudied = Math.max(1, Math.floor((endTime - state.studySessionStartTime) / (1000 * 60)));
        
        try {
          const res = await api.post('/study/sessions', {
            subjectId: state.activeStudySession.id,
            duration: minutesStudied
          });
          const newSession = { ...res.data.data, id: res.data.data._id };
          
          const subject = state.subjects.find(s => s.id === state.activeStudySession.id);
          let updatedSubjects = [...state.subjects];
          if (subject) {
            const subRes = await api.put(`/study/subjects/${state.activeStudySession.id}`, {
              totalMinutes: subject.totalMinutes + minutesStudied,
              lastStudied: new Date().toISOString()
            });
            const updatedSub = { ...subRes.data.data, id: subRes.data.data._id };
            updatedSubjects = state.subjects.map(s => s.id === state.activeStudySession.id ? updatedSub : s);
          }
          
          window.dispatchEvent(new CustomEvent('study-session-ended', {
            detail: {
              subject: state.activeStudySession,
              startTime: state.studySessionStartTime,
              endTime,
              minutesStudied
            }
          }));
          
          set({
            subjects: updatedSubjects,
            activeStudySession: null,
            studySessionStartTime: null,
            studySessions: [...state.studySessions, newSession],
            stats: {
              ...state.stats,
              studySessionsCompleted: (state.stats.studySessionsCompleted || 0) + 1,
              studyMinutes: state.stats.studyMinutes + minutesStudied,
              points: state.stats.points + Math.floor(minutesStudied / 5)
            }
          });
          await get().syncStats();
        } catch (e) {
          console.error('Failed to log finished session:', e);
          set({
            activeStudySession: null,
            studySessionStartTime: null
          });
        }
      },
      
      getStudySessionElapsedTime: () => {
        const state = get();
        if (!state.activeStudySession || !state.studySessionStartTime) {
          return 0;
        }
        const now = new Date();
        return Math.floor((now - state.studySessionStartTime) / 1000);
      },

      // Reminders actions
      addReminder: async (reminder) => {
        try {
          const res = await api.post('/reminders', reminder);
          const rem = { ...res.data.data, id: res.data.data._id };
          set(state => ({
            reminders: [...state.reminders, rem]
          }));
        } catch (e) {
          console.error('Failed to add reminder:', e);
        }
      },

      editReminder: async (updatedReminder) => {
        try {
          const res = await api.put(`/reminders/${updatedReminder.id}`, updatedReminder);
          const rem = { ...res.data.data, id: res.data.data._id };
          set(state => ({
            reminders: state.reminders.map(reminder => 
              reminder.id === updatedReminder.id ? rem : reminder
            )
          }));
        } catch (e) {
          console.error('Failed to edit reminder:', e);
        }
      },

      deleteReminder: async (reminderId) => {
        try {
          await api.delete(`/reminders/${reminderId}`);
          set(state => ({
            reminders: state.reminders.filter(reminder => reminder.id !== reminderId)
          }));
        } catch (e) {
          console.error('Failed to delete reminder:', e);
        }
      },
    }),
    {
      name: 'todo-app-storage',
      partialize: (state) => ({
        token: state.token,
        darkMode: state.darkMode
      })
    }
  )
);

// Listen to global 401 unauthorized logouts
if (typeof window !== 'undefined') {
  window.addEventListener('auth-unauthorized', () => {
    useStore.getState().logout();
  });
}