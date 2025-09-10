'use client';

import { useState, useEffect } from 'react';
import { initialSubjects, initialTodos, initialEvents, type Subject, type Todo, type CalendarEvent } from '@/lib/data';
import SubjectsSidebar from '@/components/studywise/subjects-sidebar';
import MainDashboard from '@/components/studywise/main-dashboard';
import SubjectDetails from '@/components/studywise/subject-details';
import StudywiseHeader from '@/components/studywise/studywise-header';
import { GenerateScheduleDialog } from '@/components/studywise/generate-schedule-dialog';
import { ArchitecturalBackground } from '@/components/studywise/architectural-background';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { PanelLeft } from 'lucide-react';
import { AddEventDialog } from '@/components/studywise/add-event-dialog';
import { AddTodoDialog } from '@/components/studywise/add-todo-dialog';
import { Input } from '@/components/ui/input';


export default function Home() {
  const [subjects, setSubjects] = useState<Subject[]>(initialSubjects);
  const [todos, setTodos] = useState<Todo[]>(initialTodos);
  const [events, setEvents] = useState<CalendarEvent[]>(initialEvents);
  const [selectedSubject, setSelectedSubject] = useState<Subject>(subjects[0]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedSchedule, setGeneratedSchedule] = useState<string | null>(null);
  const [isAddEventDialogOpen, setIsAddEventDialogOpen] = useState(false);
  const [isAddTodoDialogOpen, setIsAddTodoDialogOpen] = useState(false);
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(undefined);
  const [userName, setUserName] = useState('');
  
  useEffect(() => {
    setSelectedDate(new Date());
  }, []);

  const handleSelectSubject = (subjectId: string) => {
    const subject = subjects.find(s => s.id === subjectId);
    if (subject) {
      setSelectedSubject(subject);
    }
  };

  const handleTodoToggle = (todoId: string) => {
    setTodos(prevTodos =>
      prevTodos.map(todo =>
        todo.id === todoId ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };
  
  const handleAddTodo = (todo: Omit<Todo, 'id' | 'completed'>) => {
    const newTodo: Todo = {
      ...todo,
      id: `todo-${Date.now()}`,
      completed: false,
    };
    setTodos(prevTodos => [...prevTodos, newTodo]);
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
            <div className="w-3 h-3 rounded-full bg-red-500"></div>
            <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
            <div className="w-3 h-3 rounded-full bg-green-500"></div>
          </div>
          <div className="hidden sm:flex flex-1 items-center justify-center gap-2">
            <span className="text-lg font-medium text-foreground">Welcome!</span>
            <Input
              type="text"
              placeholder="Enter your name"
              value={userName}
              onChange={(e) => setUserName(e.target.value)}
              className="w-48 bg-input border-0 focus:ring-2 focus:ring-primary"
            />
          </div>
          <div className="md:hidden">
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon">
                  <PanelLeft className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="p-0 w-72 bg-card/80 backdrop-blur-2xl border-r border-white/10">
                <SheetHeader>
                  <SheetTitle className="sr-only">Subjects Sidebar</SheetTitle>
                </SheetHeader>
                <SubjectsSidebar
                  subjects={subjects}
                  selectedSubjectId={selectedSubject.id}
                  onSelectSubject={handleSelectSubject}
                />
              </SheetContent>
            </Sheet>
          </div>
        </div>

        {/* App Content */}
        <div className="flex flex-1 overflow-hidden">
          <aside className="hidden md:block w-64 xl:w-72 flex-shrink-0 border-r border-white/10 overflow-y-auto">
            <SubjectsSidebar
              subjects={subjects}
              selectedSubjectId={selectedSubject.id}
              onSelectSubject={handleSelectSubject}
            />
          </aside>

          <div className="flex-1 flex flex-col overflow-hidden">
            <StudywiseHeader />
            <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2">
                <MainDashboard 
                  todos={todos} 
                  onTodoToggle={handleTodoToggle}
                  onAddTodoClick={() => setIsAddTodoDialogOpen(true)}
                  events={events}
                  onDateSelect={handleDateSelect}
                  selectedDate={selectedDate}
                  selectedDateEvents={selectedDateEvents}
                  onAddEventClick={openAddEventDialog}
                />
              </div>
              <div className="hidden lg:block">
                <SubjectDetails
                  subject={selectedSubject}
                  subjects={subjects}
                  setIsGenerating={setIsGenerating}
                  setGeneratedSchedule={setGeneratedSchedule}
                  isGenerating={isGenerating}
                />
              </div>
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
        subjects={subjects}
        onAddTodo={handleAddTodo}
      />
    </div>
  );
}
