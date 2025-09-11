'use client';

import { useState, useEffect } from 'react';
import { initialSubjects, initialTodos, initialEvents, type Subject, type Todo, type CalendarEvent, type Notification, initialNotifications, subjectColors } from '@/lib/data';
import SubjectsSidebar from '@/components/studywise/subjects-sidebar';
import MainDashboard from '@/components/studywise/main-dashboard';
import StudywiseHeader from '@/components/studywise/studywise-header';
import { GenerateScheduleDialog } from '@/components/studywise/generate-schedule-dialog';
import { ArchitecturalBackground } from '@/components/studywise/architectural-background';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { Menu } from 'lucide-react';
import { AddEventDialog } from '@/components/studywise/add-event-dialog';
import { AddTodoDialog } from '@/components/studywise/add-todo-dialog';
import { AddSubjectDialog } from '@/components/studywise/add-subject-dialog';
import { Input } from '@/components/ui/input';
import { formatDistanceToNow } from 'date-fns';


export default function Home() {
  const [subjects, setSubjects] = useState<Subject[]>(initialSubjects);
  const [todos, setTodos] = useState<Todo[]>(initialTodos);
  const [events, setEvents] = useState<CalendarEvent[]>(initialEvents);
  const [notifications, setNotifications] = useState<Notification[]>(initialNotifications);
  const [generatedSchedule, setGeneratedSchedule] = useState<string | null>(null);
  const [isAddEventDialogOpen, setIsAddEventDialogOpen] = useState(false);
  const [isAddTodoDialogOpen, setIsAddTodoDialogOpen] = useState(false);
  const [isAddSubjectDialogOpen, setIsAddSubjectDialogOpen] = useState(false);
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(undefined);
  const [userName, setUserName] = useState('');
  
  useEffect(() => {
    if (!selectedDate) {
      setSelectedDate(new Date());
    }
  }, [selectedDate]);

  const handleTodoToggle = (todoId: string) => {
    setTodos(prevTodos =>
      prevTodos.map(todo =>
        todo.id === todoId ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const handleDeleteTodo = (todoId: string) => {
    setTodos(prevTodos => prevTodos.filter(todo => todo.id !== todoId));
  };
  
  const handleAddTodo = (todo: Omit<Todo, 'id' | 'completed'>) => {
    const newTodo: Todo = {
      ...todo,
      id: `todo-${Date.now()}`,
      completed: false,
    };
    setTodos(prevTodos => [...prevTodos, newTodo]);
    
    const newNotification: Notification = {
      id: `notif-${Date.now()}`,
      message: `New task added: "${todo.task}"`,
      time: 'Just now',
      type: 'task',
      read: false,
    };
    setNotifications(prev => [newNotification, ...prev]);
  };

  const handleDateSelect = (date: Date | undefined) => {
    setSelectedDate(date);
  };
  
  const openAddEventDialog = () => {
    if(selectedDate && selectedDate < new Date(new Date().setDate(new Date().getDate() - 1))) return;
    setIsAddEventDialogOpen(true);
  }

  const handleAddEvent = (event: Omit<CalendarEvent, 'id'>) => {
    const newEvent: CalendarEvent = {
      ...event,
      id: `evt-${Date.now()}`
    };
    setEvents(prevEvents => [...prevEvents, newEvent]);

    const timeToEvent = formatDistanceToNow(newEvent.date, { addSuffix: true });
    const newNotification: Notification = {
      id: `notif-${Date.now()}`,
      message: `New event: "${newEvent.title}" is ${timeToEvent}.`,
      time: 'Just now',
      type: 'event',
      read: false,
    };
    setNotifications(prev => [newNotification, ...prev]);
  };
  
  const handleDeleteEvent = (eventId: string) => {
    setEvents(prevEvents => prevEvents.filter(event => event.id !== eventId));
  };

  const handleAddSubject = (subject: Omit<Subject, 'id' | 'progress' | 'color'>) => {
    const newSubject: Subject = {
      ...subject,
      id: `subject-${Date.now()}`,
      progress: 0,
      color: subjectColors[subjects.length % subjectColors.length],
    };
    setSubjects(prevSubjects => [...prevSubjects, newSubject]);
    
    const newNotification: Notification = {
      id: `notif-${Date.now()}`,
      message: `New subject added: "${subject.name}"`,
      time: 'Just now',
      type: 'task', // Or a new type 'subject'
      read: false,
    };
    setNotifications(prev => [newNotification, ...prev]);
  };

  const handleDeleteSubject = (subjectId: string) => {
    setSubjects(prevSubjects => prevSubjects.filter(s => s.id !== subjectId));
    setTodos(prevTodos => prevTodos.filter(t => t.subjectId !== subjectId));
  };

  const selectedDateEvents = events.filter(event => 
    selectedDate && event.date.toDateString() === selectedDate.toDateString()
  );

  return (
    <div className="min-h-screen w-full bg-background flex flex-col items-center justify-center p-4 relative overflow-hidden">
      <ArchitecturalBackground />
      <div className="w-full max-w-screen-2xl h-full md:h-[90vh] md:min-h-[700px] z-10 bg-card/50 backdrop-blur-2xl border border-white/10 rounded-xl shadow-2xl shadow-primary/10 flex flex-col">
        {/* Browser Chrome */}
        <div className="flex-shrink-0 px-4 py-3 border-b border-white/10 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon">
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="p-0 w-72 bg-card/80 backdrop-blur-2xl border-r-0 h-full md:h-[calc(90vh-1px)] md:top-[calc(5vh+1px)] md:rounded-l-xl">
                <SubjectsSidebar
                  subjects={subjects}
                  onAddSubjectClick={() => setIsAddSubjectDialogOpen(true)}
                  onDeleteSubject={handleDeleteSubject}
                />
              </SheetContent>
            </Sheet>
          </div>
          <div className="flex-1 flex items-center justify-center gap-2">
            <span className="text-lg font-medium text-foreground">Welcome!</span>
            <Input
              type="text"
              placeholder="Enter your name"
              value={userName}
              onChange={(e) => setUserName(e.target.value)}
              className="w-48 bg-input border-0 focus:ring-2 focus:ring-primary"
            />
          </div>
          <div className="w-10"></div> {/* Placeholder to balance the header */}
        </div>

        {/* App Content */}
        <div className="flex flex-1 overflow-hidden">
          <div className="flex-1 flex flex-col overflow-hidden">
            <StudywiseHeader notifications={notifications} setNotifications={setNotifications} />
            <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8">
                <MainDashboard 
                  todos={todos} 
                  onTodoToggle={handleTodoToggle}
                  onDeleteTodo={handleDeleteTodo}
                  onAddTodoClick={() => setIsAddTodoDialogOpen(true)}
                  events={events}
                  onDateSelect={handleDateSelect}
                  selectedDate={selectedDate}
                  selectedDateEvents={selectedDateEvents}
                  onAddEventClick={openAddEventDialog}
                  onDeleteEvent={handleDeleteEvent}
                />
            </main>
          </div>
        </div>
      </div>
      <GenerateScheduleDialog
        isOpen={!!generatedSchedule}
        setIsOpen={(isOpen) => !isOpen && setGeneratedSchedule(null)}
        schedule={generatedSchedule}
      />
      <AddEventDialog
        isOpen={isAddEventDialogOpen}
        setIsOpen={setIsAddEventDialogOpen}
        date={selectedDate}
        onAddEvent={handleAddEvent}
      />
      <AddTodoDialog
        isOpen={isAddTodoDialogOpen}
        setIsOpen={setIsAddTodoDialogOpen}
        onAddTodo={handleAddTodo}
      />
      <AddSubjectDialog
        isOpen={isAddSubjectDialogOpen}
        setIsOpen={setIsAddSubjectDialogOpen}
        onAddSubject={handleAddSubject}
      />
    </div>
  );
}
