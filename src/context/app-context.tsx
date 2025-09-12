'use client';

import { createContext, useContext, useState, ReactNode, useCallback, useEffect } from 'react';
import { 
  type Subject, 
  type Todo, 
  type CalendarEvent,
  initialSubjects,
  initialTodos,
  initialEvents,
  subjectColors
} from '@/lib/data';
import { useIsMobile } from '@/hooks/use-mobile';

interface AppContextType {
  subjects: Subject[];
  addSubject: (subject: Omit<Subject, 'id' | 'progress' | 'color'>) => Subject;
  deleteSubject: (subjectId: string) => void;
  updateSubject: (subjectId: string, updates: Partial<Omit<Subject, 'id'>>) => void;
  todos: Todo[];
  addTodo: (todo: Omit<Todo, 'id' | 'completed'>) => Todo;
  toggleTodo: (todoId: string) => void;
  deleteTodo: (todoId: string) => void;
  events: CalendarEvent[];
  addEvent: (event: Omit<CalendarEvent, 'id'>) => CalendarEvent;
  deleteEvent: (eventId: string) => void;
  isSidebarOpen: boolean;
  setSidebarOpen: (open: boolean) => void;
  toggleSidebar: () => void;
  isAddSubjectDialogOpen: boolean;
  setAddSubjectDialogOpen: (open: boolean) => void;
  onAddSubjectClick: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

// Helper function to get data from localStorage
const getFromStorage = <T>(key: string, defaultValue: T): T => {
  if (typeof window === 'undefined') {
    return defaultValue;
  }
  try {
    const item = window.localStorage.getItem(key);
    if (item) {
        // Special handling for events to parse dates correctly
        if (key === 'events' || key === 'subjects') {
            return JSON.parse(item, (key, value) => {
                if (key === 'date' || key === 'deadline') {
                    return value ? new Date(value) : undefined;
                }
                return value;
            });
        }
        return JSON.parse(item);
    }
    return defaultValue;
  } catch (error) {
    console.warn(`Error reading localStorage key “${key}”:`, error);
    return defaultValue;
  }
};

export function AppProvider({ children }: { children: ReactNode }) {
  const [subjects, setSubjects] = useState<Subject[]>(() => getFromStorage('subjects', initialSubjects));
  const [todos, setTodos] = useState<Todo[]>(() => getFromStorage('todos', initialTodos));
  const [events, setEvents] = useState<CalendarEvent[]>(() => getFromStorage('events', initialEvents));
  const [isAddSubjectDialogOpen, setAddSubjectDialogOpen] = useState(false);
  const isMobile = useIsMobile();
  const [isSidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    if (!isMobile) {
      setSidebarOpen(false);
    }
  }, [isMobile]);

  useEffect(() => {
    try {
      localStorage.setItem('subjects', JSON.stringify(subjects));
    } catch (error) {
      console.warn('Error saving subjects to localStorage:', error);
    }
  }, [subjects]);

  useEffect(() => {
    try {
      localStorage.setItem('todos', JSON.stringify(todos));
    } catch (error) {
      console.warn('Error saving todos to localStorage:', error);
    }
  }, [todos]);

  useEffect(() => {
    try {
      localStorage.setItem('events', JSON.stringify(events));
    } catch (error) {
      console.warn('Error saving events to localStorage:', error);
    }
  }, [events]);

  const addSubject = useCallback((subject: Omit<Subject, 'id' | 'progress' | 'color'>) => {
    const newSubject: Subject = {
      ...subject,
      id: `subj-${Date.now()}`,
      progress: 0,
      color: subjectColors[subjects.length % subjectColors.length],
    };
    setSubjects(prevSubjects => [...prevSubjects, newSubject]);
    return newSubject;
  }, [subjects.length]);

  const deleteSubject = useCallback((subjectId: string) => {
    setSubjects(prevSubjects => prevSubjects.filter(s => s.id !== subjectId));
    setTodos(prevTodos => prevTodos.filter(t => t.subjectId !== subjectId)); // Also delete associated todos
  }, []);

  const updateSubject = useCallback((subjectId: string, updates: Partial<Omit<Subject, 'id'>>) => {
    setSubjects(prevSubjects =>
      prevSubjects.map(s =>
        s.id === subjectId ? { ...s, ...updates } : s
      )
    );
  }, []);

  const addTodo = useCallback((todo: Omit<Todo, 'id' | 'completed'>) => {
    const newTodo: Todo = {
      ...todo,
      id: `todo-${Date.now()}`,
      completed: false,
    };
    setTodos(prevTodos => [...prevTodos, newTodo]);
    return newTodo;
  }, []);

  const toggleTodo = useCallback((todoId: string) => {
    setTodos(prevTodos =>
      prevTodos.map(todo =>
        todo.id === todoId ? { ...todo, completed: !todo.completed } : todo
      )
    );
  }, []);

  const deleteTodo = useCallback((todoId: string) => {
    setTodos(prevTodos => prevTodos.filter(todo => todo.id !== todoId));
  }, []);

  const addEvent = useCallback((event: Omit<CalendarEvent, 'id'>) => {
    const newEvent: CalendarEvent = {
      ...event,
      id: `evt-${Date.now()}`
    };
    setEvents(prevEvents => [...prevEvents, newEvent]);
    return newEvent;
  }, []);
  
  const deleteEvent = useCallback((eventId: string) => {
    setEvents(prevEvents => prevEvents.filter(event => event.id !== eventId));
  }, []);

  const toggleSidebar = useCallback(() => {
    setSidebarOpen(prev => !prev);
  }, []);

  const onAddSubjectClick = useCallback(() => {
    setAddSubjectDialogOpen(true);
    if(isMobile) setSidebarOpen(false);
  }, [isMobile]);

  const value = {
    subjects,
    addSubject,
    deleteSubject,
    updateSubject,
    todos,
    addTodo,
    toggleTodo,
    deleteTodo,
    events,
    addEvent,
    deleteEvent,
    isSidebarOpen,
    setSidebarOpen,
    toggleSidebar,
    isAddSubjectDialogOpen,
    setAddSubjectDialogOpen,
    onAddSubjectClick,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useAppContext() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
}
