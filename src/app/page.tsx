'use client';

import { useState, useEffect } from 'react';
import { type Todo, type CalendarEvent, type Notification, type Subject } from '@/lib/data';
import MainDashboard from '@/components/studywise/main-dashboard';
import StudywiseHeader from '@/components/studywise/studywise-header';
import { ArchitecturalBackground } from '@/components/studywise/architectural-background';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { Menu } from 'lucide-react';
import { AddEventDialog } from '@/components/studywise/add-event-dialog';
import { AddTodoDialog } from '@/components/studywise/add-todo-dialog';
import { Input } from '@/components/ui/input';
import { formatDistanceToNow, isFuture, isToday } from 'date-fns';
import { useAppContext } from '@/context/app-context';
import SubjectsSidebar from '@/components/studywise/subjects-sidebar';
import { AddSubjectDialog } from '@/components/studywise/add-subject-dialog';


export default function Home() {
  const { 
    subjects,
    addSubject,
    deleteSubject,
    todos,
    addTodo,
    toggleTodo,
    deleteTodo,
    events,
    addEvent,
    deleteEvent,
  } = useAppContext();
  
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [isAddEventDialogOpen, setIsAddEventDialogOpen] = useState(false);
  const [isAddTodoDialogOpen, setIsAddTodoDialogOpen] = useState(false);
  const [isAddSubjectDialogOpen, setIsAddSubjectDialogOpen] = useState(false);
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(undefined);
  const [userName, setUserName] = useState('');
  const [isClient, setIsClient] = useState(false);
  
  useEffect(() => {
    // This will only run on the client, after initial hydration
    setIsClient(true);
    setSelectedDate(new Date());

    const newNotifications: Notification[] = [];
    
    // Generate notifications for upcoming events
    events.forEach(event => {
      if (isToday(event.date) || isFuture(event.date)) {
        const timeToEvent = formatDistanceToNow(event.date, { addSuffix: true });
        newNotifications.push({
          id: `notif-evt-${event.id}`,
          message: `Event "${event.title}" is ${timeToEvent}.`,
          time: 'Just now',
          type: 'event',
          read: false,
        });
      }
    });

    // Generate notification for pending tasks
    const pendingTodos = todos.filter(todo => !todo.completed).length;
    if (pendingTodos > 0) {
      newNotifications.push({
        id: `notif-tasks-${Date.now()}`,
        message: `You have ${pendingTodos} pending task${pendingTodos > 1 ? 's' : ''}.`,
        time: 'Just now',
        type: 'task',
        read: false,
      });
    }

    setNotifications(prev => {
        const existingIds = new Set(prev.map(n => n.id));
        const filteredNew = newNotifications.filter(n => !existingIds.has(n.id));
        return [...filteredNew, ...prev];
    });

  }, [events, todos]);

  const handleAddTodoWithNotification = (todo: Omit<Todo, 'id' | 'completed'>) => {
    const newTodo = addTodo(todo);
    const newNotification: Notification = {
      id: `notif-task-${newTodo.id}`,
      message: `New task added: "${newTodo.task}"`,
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

  const handleAddEventWithNotification = (event: Omit<CalendarEvent, 'id'>) => {
    const newEvent = addEvent(event);

    const timeToEvent = formatDistanceToNow(newEvent.date, { addSuffix: true });
    const newNotification: Notification = {
      id: `notif-evt-${newEvent.id}`,
      message: `New event: "${newEvent.title}" is ${timeToEvent}.`,
      time: 'Just now',
      type: 'event',
      read: false,
    };
    setNotifications(prev => [newNotification, ...prev]);
  };

  const handleAddSubjectWithNotification = (subject: Omit<Subject, 'id' | 'progress' | 'color'>) => {
    const newSubject = addSubject(subject);
    const newNotification: Notification = {
      id: `notif-subj-${newSubject.id}`,
      message: `New subject added: "${newSubject.name}"`,
      time: 'Just now',
      type: 'task', // Or a new type 'subject'
      read: false,
    };
    setNotifications(prev => [newNotification, ...prev]);
  };
  
  const selectedDateEvents = events.filter(event => 
    selectedDate && event.date.toDateString() === selectedDate.toDateString()
  );

  const generalTodos = todos.filter(todo => todo.subjectId === 'general');
  const completedTodos = generalTodos.filter(todo => todo.completed).length;
  const totalTodos = generalTodos.length;
  const completionPercentage = totalTodos > 0 ? (completedTodos / totalTodos) * 100 : 0;

  return (
    <div className="min-h-screen w-full bg-background flex flex-col items-center justify-center p-4 relative overflow-hidden">
      <ArchitecturalBackground />
      <div className="w-full max-w-screen-2xl h-full md:h-[90vh] md:min-h-[700px] z-10 bg-card/50 backdrop-blur-2xl border border-white/10 rounded-xl shadow-2xl shadow-primary/10 flex flex-col">
        {/* Browser Chrome */}
        <div className="flex-shrink-0 px-4 py-3 border-b border-white/10 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="md:hidden">
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="p-0 w-72 bg-card/80 backdrop-blur-2xl border-r-0 h-full md:h-[calc(90vh-1px)] md:top-[calc(5vh+1px)] md:rounded-l-xl">
                 <SubjectsSidebar 
                    subjects={subjects}
                    onAddSubject={() => setIsAddSubjectDialogOpen(true)}
                    onDeleteSubject={deleteSubject}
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
           <div className="hidden md:block md:w-72">
             <SubjectsSidebar 
                subjects={subjects}
                onAddSubject={() => setIsAddSubjectDialogOpen(true)}
                onDeleteSubject={deleteSubject}
             />
           </div>
          <div className="flex-1 flex flex-col overflow-hidden">
            <StudywiseHeader notifications={notifications} setNotifications={setNotifications} />
            <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8">
                <MainDashboard 
                  todos={generalTodos} 
                  onTodoToggle={toggleTodo}
                  onDeleteTodo={deleteTodo}
                  onAddTodoClick={() => setIsAddTodoDialogOpen(true)}
                  events={events}
                  onDateSelect={handleDateSelect}
                  selectedDate={selectedDate}
                  selectedDateEvents={selectedDateEvents}
                  onAddEventClick={openAddEventDialog}
                  onDeleteEvent={deleteEvent}
                  completionPercentage={completionPercentage}
                />
            </main>
          </div>
        </div>
      </div>
      <AddEventDialog
        isOpen={isAddEventDialogOpen}
        setIsOpen={setIsAddEventDialogOpen}
        date={selectedDate}
        onAddEvent={handleAddEventWithNotification}
      />
      <AddTodoDialog
        isOpen={isAddTodoDialogOpen}
        setIsOpen={setIsAddTodoDialogOpen}
        onAddTodo={handleAddTodoWithNotification}
        subjectId="general"
      />
       <AddSubjectDialog
        isOpen={isAddSubjectDialogOpen}
        setIsOpen={setIsAddSubjectDialogOpen}
        onAddSubject={handleAddSubjectWithNotification}
      />
    </div>
  );
}
