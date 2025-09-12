
'use client';

import { useState, useEffect } from 'react';
import { type Todo, type CalendarEvent, type Notification, type Subject } from '@/lib/data';
import MainDashboard from '@/components/studywise/main-dashboard';
import StudywiseHeader from '@/components/studywise/studywise-header';
import { ArchitecturalBackground } from '@/components/studywise/architectural-background';
import { Button } from '@/components/ui/button';
import { PlusCircle } from 'lucide-react';
import { AddEventDialog } from '@/components/studywise/add-event-dialog';
import { AddTodoDialog } from '@/components/studywise/add-todo-dialog';
import { Input } from '@/components/ui/input';
import { useAppContext } from '@/context/app-context';
import { AddSubjectDialog } from '@/components/studywise/add-subject-dialog';
import SubjectsSidebar from '@/components/studywise/subjects-sidebar';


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
    isAddSubjectDialogOpen,
    setAddSubjectDialogOpen,
  } = useAppContext();
  
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [isAddEventDialogOpen, setIsAddEventDialogOpen] = useState(false);
  const [isAddTodoDialogOpen, setIsAddTodoDialogOpen] = useState(false);
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(undefined);
  const [userName, setUserName] = useState('');
  const [isClient, setIsClient] = useState(false);
  
  useEffect(() => {
    // This will only run on the client, after initial hydration
    setIsClient(true);
    setSelectedDate(new Date());

    const upcomingEvents = events.filter(event => {
      const now = new Date();
      const eventDate = new Date(event.date);
      const diffTime = eventDate.getTime() - now.getTime();
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
      return diffDays > 0 && diffDays <= 7;
    });

    let newNotifications: Notification[] = upcomingEvents.map(event => ({
      id: `notif-event-${event.id}`,
      message: `Upcoming event: "${event.title}" is in ${Math.ceil((new Date(event.date).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24))} days.`,
      time: new Date(event.date).toLocaleDateString(),
      type: 'event',
      read: false,
    }));
    
    const pendingTasks = todos.filter(todo => !todo.completed);
    if(pendingTasks.length > 0){
        newNotifications.push({
            id: 'notif-pending-tasks',
            message: `You have ${pendingTasks.length} pending tasks.`,
            time: 'Just now',
            type: 'task',
            read: false,
        })
    }
    
    const upcomingDeadlines = subjects.filter(subject => {
        if (!subject.deadline) return false;
        const now = new Date();
        const deadlineDate = new Date(subject.deadline);
        const diffTime = deadlineDate.getTime() - now.getTime();
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        return diffDays > 0 && diffDays <= 7;
    });

    const deadlineNotifications: Notification[] = upcomingDeadlines.map(subject => ({
        id: `notif-deadline-${subject.id}`,
        message: `Deadline for "${subject.name}" is in ${Math.ceil((new Date(subject.deadline!).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24))} days.`,
        time: new Date(subject.deadline!).toLocaleDateString(),
        type: 'deadline',
        read: false,
    }));

    newNotifications = [...newNotifications, ...deadlineNotifications];

    setNotifications(prev => [...newNotifications, ...prev.filter(n => !newNotifications.some(nn => nn.id === n.id))]);
  }, [events, todos, subjects]);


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
    const newNotification: Notification = {
      id: `notif-evt-${newEvent.id}`,
      message: `New event: "${newEvent.title}"`,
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
    <div className="min-h-screen w-full bg-background flex flex-col items-center justify-center p-0 md:p-4 relative overflow-hidden">
      <ArchitecturalBackground />
      <div className="w-full h-full md:h-[90vh] md:min-h-[700px] z-10 bg-card/50 backdrop-blur-2xl border border-white/10 rounded-none md:rounded-xl shadow-2xl shadow-primary/10 flex flex-col">
        {/* Browser Chrome */}
        <div className="flex-shrink-0 px-4 py-3 border-b border-white/10 hidden md:flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="flex gap-1.5">
              <div className="w-3 h-3 rounded-full bg-red-500"></div>
              <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
              <div className="w-3 h-3 rounded-full bg-green-500"></div>
            </div>
          </div>
          <div className="flex-1 flex items-center justify-center">
            <Input
              type="text"
              placeholder="Enter your name"
              value={userName}
              onChange={(e) => setUserName(e.target.value)}
              className="w-48 bg-input border-0 text-center focus:ring-2 focus:ring-primary"
            />
          </div>
          <div className="w-16"></div>
        </div>

        {/* App Content */}
        <div className="flex flex-1 overflow-hidden">
          <SubjectsSidebar />
          <div className="flex-1 flex flex-col overflow-hidden">
            <StudywiseHeader 
              notifications={notifications} 
              setNotifications={setNotifications} 
              userName={userName}
            />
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
        setIsOpen={setAddSubjectDialogOpen}
        onAddSubject={handleAddSubjectWithNotification}
      />
    </div>
  );
}
