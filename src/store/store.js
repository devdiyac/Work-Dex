import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { v4 as uuidv4 } from 'uuid';
import { playSound } from '../utils/soundUtils';

// Mock data for initial state
const mockTasks = [
  {
    id: '1',
    title: 'Complete Project Proposal',
    description: 'Finish the proposal for the new client project',
    category: 'Work',
    dueDate: '2025-04-05',
    priority: 'high',
    completed: false,
    createdAt: '2025-03-28T10:00:00.000Z'
  },
  {
    id: '2',
    title: 'Grocery Shopping',
    description: 'Buy fruits, vegetables, and snacks',
    category: 'Personal',
    dueDate: '2025-04-01',
    priority: 'medium',
    completed: false,
    createdAt: '2025-03-28T11:30:00.000Z'
  },
  {
    id: '3',
    title: 'Study React Hooks',
    description: 'Learn about useEffect, useMemo, and useCallback',
    category: 'Study',
    dueDate: '2025-04-03',
    priority: 'high',
    completed: false,
    createdAt: '2025-03-29T09:15:00.000Z'
  },
  {
    id: '4',
    title: 'Morning Jog',
    description: 'Run for 30 minutes in the park',
    category: 'Health',
    dueDate: '2025-03-30',
    priority: 'low',
    completed: true,
    createdAt: '2025-03-27T18:45:00.000Z'
  }
];

// Initial study subjects
const initialStudySubjects = [
  {
    id: uuidv4(),
    name: 'Mathematics',
    color: 'blue',
    icon: 'calculator',
    totalMinutes: 60,
    lastStudied: '2025-03-25T10:00:00.000Z'
  },
  {
    id: uuidv4(),
    name: 'Computer Science',
    color: 'purple',
    icon: 'laptop',
    totalMinutes: 45,
    lastStudied: '2025-03-27T15:30:00.000Z'
  },
  {
    id: uuidv4(),
    name: 'Physics',
    color: 'green',
    icon: 'atom',
    totalMinutes: 30,
    lastStudied: '2025-03-26T09:15:00.000Z'
  }
];

// Initial study notes
const initialStudyNotes = [
  {
    id: uuidv4(),
    subjectId: initialStudySubjects[0].id,
    title: 'Calculus Formulas',
    content: 'Integration by parts: ∫u(x)v′(x)dx = u(x)v(x) − ∫v(x)u′(x)dx',
    createdAt: '2025-03-25T10:30:00.000Z',
    updatedAt: '2025-03-25T10:30:00.000Z',
    important: true
  },
  {
    id: uuidv4(),
    subjectId: initialStudySubjects[0].id,
    title: 'Limit Rules',
    content: 'Basic limit rules:\n1. lim(x→a) [f(x) + g(x)] = lim(x→a) f(x) + lim(x→a) g(x)\n2. lim(x→a) [f(x) × g(x)] = lim(x→a) f(x) × lim(x→a) g(x)',
    createdAt: '2025-03-26T09:15:00.000Z',
    updatedAt: '2025-03-26T09:15:00.000Z',
    important: false
  },
  {
    id: uuidv4(),
    subjectId: initialStudySubjects[0].id,
    title: 'Derivative Shortcuts',
    content: 'Power Rule: d/dx(x^n) = nx^(n-1)\nExponential: d/dx(e^x) = e^x\nLogarithmic: d/dx(ln(x)) = 1/x',
    createdAt: '2025-03-27T14:20:00.000Z',
    updatedAt: '2025-03-27T14:20:00.000Z',
    important: false
  },
  {
    id: uuidv4(),
    subjectId: initialStudySubjects[1].id,
    title: 'React Hooks Summary',
    content: 'useState: For state management\nuseEffect: For side effects\nuseContext: For context API\nuseReducer: For complex state logic',
    createdAt: '2025-03-27T16:00:00.000Z',
    updatedAt: '2025-03-27T16:00:00.000Z',
    important: true
  },
  {
    id: uuidv4(),
    subjectId: initialStudySubjects[1].id,
    title: 'JavaScript Array Methods',
    content: 'map(): Transform elements and return new array\nfilter(): Return elements that pass condition\nreduce(): Accumulate values\nfind(): Return first element that passes condition',
    createdAt: '2025-03-28T11:45:00.000Z',
    updatedAt: '2025-03-28T11:45:00.000Z',
    important: true
  },
  {
    id: uuidv4(),
    subjectId: initialStudySubjects[1].id,
    title: 'CSS Flexbox Properties',
    content: 'display: flex\njustify-content: space-between\nalign-items: center\nflex-direction: column',
    createdAt: '2025-03-29T08:30:00.000Z',
    updatedAt: '2025-03-29T08:30:00.000Z',
    important: false
  },
  {
    id: uuidv4(),
    subjectId: initialStudySubjects[2].id,
    title: 'Newton\'s Laws',
    content: '1. An object at rest stays at rest unless acted upon by a force\n2. F = ma\n3. For every action, there is an equal and opposite reaction',
    createdAt: '2025-03-26T13:20:00.000Z',
    updatedAt: '2025-03-26T13:20:00.000Z',
    important: true
  },
  {
    id: uuidv4(),
    subjectId: initialStudySubjects[2].id,
    title: 'Equations of Motion',
    content: 'v = u + at\ns = ut + (1/2)at²\nv² = u² + 2as\nwhere v=final velocity, u=initial velocity, a=acceleration, t=time, s=displacement',
    createdAt: '2025-03-27T10:15:00.000Z',
    updatedAt: '2025-03-27T10:15:00.000Z',
    important: false
  },
  {
    id: uuidv4(),
    subjectId: initialStudySubjects[2].id,
    title: 'Energy Formulas',
    content: 'Kinetic Energy: KE = (1/2)mv²\nPotential Energy: PE = mgh\nWork: W = F×d×cos(θ)',
    createdAt: '2025-03-28T09:40:00.000Z',
    updatedAt: '2025-03-28T09:40:00.000Z',
    important: false
  }
];

// Create mock data for initial subjects and notes
const mockSubjects = [
  {
    id: 'subject-1',
    name: 'Mathematics',
    totalMinutes: 120,
    lastStudied: new Date().toISOString()
  },
  {
    id: 'subject-2',
    name: 'Computer Science',
    totalMinutes: 90,
    lastStudied: new Date().toISOString()
  }
];

const mockNotes = [
  {
    id: 'note-1',
    subjectId: 'subject-1',
    content: 'Remember the quadratic formula: x = (-b ± √(b² - 4ac)) / 2a',
    important: true,
    timestamp: new Date().toISOString()
  },
  {
    id: 'note-2',
    subjectId: 'subject-1',
    content: 'Differentiation rules to review:\n- Power rule\n- Product rule\n- Quotient rule\n- Chain rule',
    important: false,
    timestamp: new Date().toISOString()
  },
  {
    id: 'note-3',
    subjectId: 'subject-2',
    content: 'Big O notation reference:\nO(1) - Constant\nO(log n) - Logarithmic\nO(n) - Linear\nO(n log n) - Linearithmic\nO(n²) - Quadratic\nO(2^n) - Exponential',
    important: true,
    timestamp: new Date().toISOString()
  },
  {
    id: 'note-4',
    subjectId: 'subject-1',
    content: 'Integration techniques:\n- Substitution\n- Integration by parts\n- Partial fractions\n- Trigonometric substitution',
    important: false,
    timestamp: new Date(Date.now() - 3600000).toISOString() // 1 hour ago
  },
  {
    id: 'note-5',
    subjectId: 'subject-2',
    content: 'React component lifecycle:\n1. Mounting: constructor → render → componentDidMount\n2. Updating: render → componentDidUpdate\n3. Unmounting: componentWillUnmount',
    important: true,
    timestamp: new Date(Date.now() - 7200000).toISOString() // 2 hours ago
  },
  {
    id: 'note-6',
    subjectId: 'subject-2',
    content: 'CSS Grid layout basics:\ndisplay: grid;\ngrid-template-columns: repeat(3, 1fr);\ngrid-gap: 10px;\ngrid-auto-rows: minmax(100px, auto);',
    important: false,
    timestamp: new Date(Date.now() - 10800000).toISOString() // 3 hours ago
  }
];

// Initial reminders data
const initialReminders = [
  {
    id: uuidv4(),
    title: "Mom's Birthday",
    date: "2025-05-15",
    type: "birthday",
    note: "Get flowers and chocolate cake",
    repeat: "yearly"
  },
  {
    id: uuidv4(),
    title: "Wedding Anniversary",
    date: "2025-06-22",
    type: "event",
    note: "Make dinner reservations at Le Bistro",
    repeat: "yearly"
  },
  {
    id: uuidv4(),
    title: "Dentist Appointment",
    date: "2025-04-10",
    type: "event",
    note: "Dr. Wilson at 2:30 PM",
    repeat: "once"
  }
];

export const useStore = create(
  persist(
    (set, get) => ({
      // Dark mode - set light mode as default
      darkMode: false,
      toggleDarkMode: () => set(state => ({ darkMode: !state.darkMode })),
      
      // Tasks
      tasks: mockTasks,
      addTask: (task) => set(state => ({ 
        tasks: [...state.tasks, { ...task, id: uuidv4() }],
        stats: {
          ...state.stats,
          tasksCreated: state.stats.tasksCreated + 1
        }
      })),
      editTask: (updatedTask) => set(state => ({ 
        tasks: state.tasks.map(task => 
          task.id === updatedTask.id ? updatedTask : task
        )
      })),
      deleteTask: (taskId) => set(state => ({ 
        tasks: state.tasks.filter(task => task.id !== taskId)
      })),
      completeTask: (taskId) => {
        const state = get();
        const task = state.tasks.find(t => t.id === taskId);
        
        if (!task) return;
        
        const wasCompleted = task.completed;
        const isNowCompleted = !wasCompleted;
        
        const updatedStats = { ...state.stats };
        
        // Update stats
        if (isNowCompleted) {
          updatedStats.tasksCompleted += 1;
          updatedStats.points += task.priority === 'high' ? 10 : 
                                 task.priority === 'medium' ? 5 : 3;
          
          // Play task completion sound if enabled
          playSound('taskComplete', state.settings.soundsEnabled);
          
          // Check if we should update streak
          const today = new Date().toDateString();
          if (state.stats.lastCompletionDate !== today) {
            const yesterday = new Date();
            yesterday.setDate(yesterday.getDate() - 1);
            const yesterdayString = yesterday.toDateString();
            
            if (state.stats.lastCompletionDate === yesterdayString) {
              // Continuing streak
              updatedStats.streak += 1;
            } else if (state.stats.lastCompletionDate !== today) {
              // Streak broken, start new one
              updatedStats.streak = 1;
            }
            
            updatedStats.lastCompletionDate = today;
          }
        } else {
          // Task was uncompleted
          updatedStats.tasksCompleted = Math.max(0, updatedStats.tasksCompleted - 1);
          updatedStats.points -= task.priority === 'high' ? 10 : 
                                task.priority === 'medium' ? 5 : 3;
        }
        
        set({
          tasks: state.tasks.map(t => 
            t.id === taskId ? { ...t, completed: isNowCompleted } : t
          ),
          stats: updatedStats
        });
      },
      
      // Study Sessions
      studySessions: [],
      addStudySession: (session) => set(state => {
        const updatedStats = { ...state.stats };
        updatedStats.studyMinutes += session.duration;
        updatedStats.points += Math.floor(session.duration / 5); // 1 point per 5 minutes
        
        // Update subject stats if a subject is selected
        let updatedSubjects = [...state.studySubjects];
        if (session.subjectId) {
          updatedSubjects = updatedSubjects.map(subject => 
            subject.id === session.subjectId 
              ? { 
                  ...subject, 
                  totalMinutes: subject.totalMinutes + session.duration,
                  lastStudied: new Date().toISOString()
                } 
              : subject
          );
        }
        
        return {
          studySessions: [...state.studySessions, session],
          studySubjects: updatedSubjects,
          stats: updatedStats
        };
      }),
      
      // Study Subjects
      studySubjects: initialStudySubjects,
      addStudySubject: (subject) => set(state => ({
        studySubjects: [...state.studySubjects, {
          ...subject,
          id: uuidv4(),
          totalMinutes: 0,
          lastStudied: null
        }]
      })),
      editStudySubject: (updatedSubject) => set(state => ({
        studySubjects: state.studySubjects.map(subject =>
          subject.id === updatedSubject.id ? updatedSubject : subject
        )
      })),
      deleteStudySubject: (subjectId) => set(state => ({
        studySubjects: state.studySubjects.filter(subject => subject.id !== subjectId),
        // Also delete related notes
        studyNotes: state.studyNotes.filter(note => note.subjectId !== subjectId)
      })),
      
      // Study Notes
      studyNotes: initialStudyNotes,
      addStudyNote: (note) => set(state => ({
        studyNotes: [...state.studyNotes, {
          ...note,
          id: uuidv4(),
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString()
        }]
      })),
      editStudyNote: (updatedNote) => set(state => ({
        studyNotes: state.studyNotes.map(note =>
          note.id === updatedNote.id 
            ? { ...updatedNote, updatedAt: new Date().toISOString() } 
            : note
        )
      })),
      deleteStudyNote: (noteId) => set(state => ({
        studyNotes: state.studyNotes.filter(note => note.id !== noteId)
      })),
      toggleImportantNote: (noteId) => set(state => ({
        studyNotes: state.studyNotes.map(note =>
          note.id === noteId 
            ? { ...note, important: !note.important, updatedAt: new Date().toISOString() } 
            : note
        )
      })),
      
      // User Stats & Achievements
      stats: {
        points: 45,
        streak: 3,
        tasksCompleted: 12,
        tasksCreated: 16,
        studyMinutes: 120,
        level: 2,
        lastCompletionDate: new Date().toDateString(),
        focusMinutes: 100,
        pomodoroSessions: 4,
        studySessionsCompleted: 0
      },
      
      // Function to update focus time when a Pomodoro session is completed
      addFocusTime: (minutes, sessionType) => set((state) => {
        // Only count focus time for pomodoro sessions, not breaks
        const isPomodoro = sessionType === 'pomodoro';
        const pointsEarned = isPomodoro ? Math.floor(minutes / 5) : 0; // 1 point per 5 minutes of focus
        
        return {
          stats: {
            ...state.stats,
            focusMinutes: state.stats.focusMinutes + (isPomodoro ? minutes : 0),
            studyMinutes: state.stats.studyMinutes + (isPomodoro ? minutes : 0),
            pomodoroSessions: state.stats.pomodoroSessions + (isPomodoro ? 1 : 0),
            points: state.stats.points + pointsEarned,
            // Level up if points exceed threshold (50 points per level + 50 additional per level)
            level: Math.floor(state.stats.points / (50 + 50 * state.stats.level)) + 1
          }
        };
      }),
      
      // Settings state
      settings: {
        darkMode: false,
        notificationsEnabled: true,
        soundsEnabled: true,
        dailyStudyGoal: 60, // Default daily study goal in minutes
      },
      toggleNotifications: () => set((state) => ({
        settings: {
          ...state.settings,
          notificationsEnabled: !state.settings.notificationsEnabled,
        }
      })),
      toggleSounds: () => set((state) => ({
        settings: {
          ...state.settings,
          soundsEnabled: !state.settings.soundsEnabled,
        }
      })),
      updateDailyStudyGoal: (minutes) => set((state) => ({
        settings: {
          ...state.settings,
          dailyStudyGoal: minutes,
        }
      })),
      
      // Study subjects state
      subjects: mockSubjects,
      addSubject: (name) => set((state) => ({
        subjects: [
          ...state.subjects,
          {
            id: `subject-${Date.now()}`,
            name,
            totalMinutes: 0,
            lastStudied: null
          }
        ]
      })),
      editSubject: (id, name) => set((state) => ({
        subjects: state.subjects.map(subject => 
          subject.id === id ? { ...subject, name } : subject
        )
      })),
      deleteSubject: (id) => set((state) => ({
        subjects: state.subjects.filter(subject => subject.id !== id),
        // Also delete all notes associated with this subject
        notes: state.notes.filter(note => note.subjectId !== id)
      })),
      updateSubjectStudyTime: (id, minutes) => set((state) => ({
        subjects: state.subjects.map(subject => 
          subject.id === id 
            ? { 
                ...subject, 
                totalMinutes: subject.totalMinutes + minutes,
                lastStudied: new Date().toISOString()
              } 
            : subject
        )
      })),
      
      // Study notes state
      notes: mockNotes,
      addNote: (newNote) => set((state) => ({
        notes: [
          ...state.notes,
          {
            ...newNote,
            id: `note-${Date.now()}`
          }
        ]
      })),
      editNote: (id, content) => set((state) => ({
        notes: state.notes.map(note => 
          note.id === id 
            ? { 
                ...note, 
                content,
                timestamp: new Date().toISOString()
              } 
            : note
        )
      })),
      deleteNote: (id) => set((state) => ({
        notes: state.notes.filter(note => note.id !== id)
      })),
      toggleNoteImportance: (id) => set((state) => ({
        notes: state.notes.map(note => 
          note.id === id ? { ...note, important: !note.important } : note
        )
      })),
      
      // Persistent Study Timer state
      activeStudySession: null, // Current active study session
      studySessionStartTime: null, // When the session started
      studySessionGoal: 25, // Goal in minutes for the session
      
      // Start a study session
      startStudySession: (subject, goalMinutes = 25) => set((state) => {
        // Create a recurring interval to dispatch timer events
        const startTime = new Date();
        
        // Set up global interval (this will continue even when navigating)
        if (window.studyTimerInterval) {
          clearInterval(window.studyTimerInterval);
        }
        
        window.studyTimerInterval = setInterval(() => {
          const now = new Date();
          const seconds = Math.floor((now - startTime) / 1000);
          
          // Dispatch event for any listening components
          window.dispatchEvent(new CustomEvent('study-timer-tick', {
            detail: {
              subject,
              startTime,
              currentTime: now,
              timeGoal: goalMinutes,
              elapsedSeconds: seconds
            }
          }));
          
          // Check if goal reached
          const minutesElapsed = Math.floor(seconds / 60);
          if (minutesElapsed >= goalMinutes) {
            // Get the current state to access stopStudySession
            const currentState = get();
            
            // Notify goal reached
            window.dispatchEvent(new CustomEvent('study-goal-reached', {
              detail: {
                subject,
                startTime,
                goalMinutes
              }
            }));
            
            // Play study goal completion sound if enabled
            playSound('studyGoalComplete', currentState.settings.soundsEnabled);
            
            // Automatically stop the study session
            currentState.stopStudySession();
            
            // Update study sessions completed count
            set(state => ({
              stats: {
                ...state.stats,
                studySessionsCompleted: (state.stats.studySessionsCompleted || 0) + 1
              }
            }));
          }
        }, 1000);
        
        // Notify that study has started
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
      
      // Stop the current study session
      stopStudySession: () => set((state) => {
        if (!state.activeStudySession || !state.studySessionStartTime) {
          return state;
        }
        
        // Clear the global interval
        if (window.studyTimerInterval) {
          clearInterval(window.studyTimerInterval);
          window.studyTimerInterval = null;
        }
        
        const endTime = new Date();
        const minutesStudied = Math.max(1, Math.floor((endTime - state.studySessionStartTime) / (1000 * 60)));
        
        // Update subject study time
        const updatedSubjects = state.subjects.map(subject => 
          subject.id === state.activeStudySession.id 
            ? { 
                ...subject, 
                totalMinutes: subject.totalMinutes + minutesStudied,
                lastStudied: new Date().toISOString()
              } 
            : subject
        );
        
        // Notify that study has ended
        window.dispatchEvent(new CustomEvent('study-session-ended', {
          detail: {
            subject: state.activeStudySession,
            startTime: state.studySessionStartTime,
            endTime,
            minutesStudied
          }
        }));
        
        return {
          subjects: updatedSubjects,
          activeStudySession: null,
          studySessionStartTime: null,
          // Don't reset the goal so it remembers the last used value
          stats: {
            ...state.stats,
            studySessionsCompleted: (state.stats.studySessionsCompleted || 0) + 1
          }
        };
      }),
      
      // Get elapsed time in seconds for the current study session
      getStudySessionElapsedTime: () => {
        const state = get();
        if (!state.activeStudySession || !state.studySessionStartTime) {
          return 0;
        }
        
        const now = new Date();
        return Math.floor((now - state.studySessionStartTime) / 1000);
      },

      // Reminders
      reminders: initialReminders,
      addReminder: (reminder) => set(state => ({
        reminders: [...state.reminders, { ...reminder, id: uuidv4() }]
      })),
      editReminder: (updatedReminder) => set(state => ({
        reminders: state.reminders.map(reminder => 
          reminder.id === updatedReminder.id ? updatedReminder : reminder
        )
      })),
      deleteReminder: (reminderId) => set(state => ({
        reminders: state.reminders.filter(reminder => reminder.id !== reminderId)
      })),
    }),
    {
      name: 'todo-app-storage',
      partialize: (state) => ({
        darkMode: state.darkMode,
        tasks: state.tasks,
        stats: state.stats,
        studySessions: state.studySessions,
        studySubjects: state.studySubjects,
        studyNotes: state.studyNotes,
        subjects: state.subjects,
        notes: state.notes,
        settings: state.settings,
        reminders: state.reminders
      })
    }
  )
); 