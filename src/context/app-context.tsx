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
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [subjects, setSubjects] = useState<Subject[]>(initialSubjects);
  const [todos, setTodos] = useState<Todo[]>(initialTodos);
  const [events, setEvents] = useState<CalendarEvent[]>(initialEvents);

  const updateSubjectProgress = useCallback((subjectId: string) => {
    const subjectTodos = todos.filter(t => t.subjectId === subjectId);
    if (subjectTodos.length === 0) {
      setSubjects(prev => prev.map(s => s.id === subjectId ? { ...s, progress: 0 } : s));
      return;
    }
    const completedTodos = subjectTodos.filter(t => t.completed).length;
    const progress = (completedTodos / subjectTodos.length) * 100;
    setSubjects(prev => prev.map(s => s.id === subjectId ? { ...s, progress } : s));
  }, [todos]);

  useEffect(() => {
    subjects.forEach(subject => {
      updateSubjectProgress(subject.id);
    });
  }, [todos, subjects, updateSubjectProgress]);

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
