'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ListTodo, CalendarDays, PlusCircle } from 'lucide-react';
import CalendarView from './calendar-view';
import TodoList from './todo-list';
import { type Todo, type CalendarEvent } from '@/lib/data';
import EventsView from './events-view';
import { Button } from '../ui/button';
import { Progress } from '@/components/ui/progress';

interface MainDashboardProps {
  todos: Todo[];
  onTodoToggle: (id: string) => void;
  onDeleteTodo: (id: string) => void;
  onAddTodoClick: () => void;
  events: CalendarEvent[];
  onDateSelect: (date: Date | undefined) => void;
  selectedDate: Date | undefined;
  selectedDateEvents: CalendarEvent[];
  onAddEventClick: () => void;
  onDeleteEvent: (id: string) => void;
  completionPercentage: number;
}

export default function MainDashboard({ todos, onTodoToggle, onDeleteTodo, onAddTodoClick, events, onDateSelect, selectedDate, selectedDateEvents, onAddEventClick, onDeleteEvent, completionPercentage }: MainDashboardProps) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      <div className="space-y-8">
        <Card className="bg-transparent border-none shadow-none">
          <CardHeader className="flex flex-row items-center justify-between p-0 mb-4">
            <CardTitle className="flex items-center gap-3 text-2xl font-bold">
              <ListTodo className="text-primary" />
              General To-Do List
            </CardTitle>
            <Button variant="ghost" size="icon" onClick={onAddTodoClick} className="text-muted-foreground hover:text-primary">
              <PlusCircle className="h-6 w-6" />
            </Button>
          </CardHeader>
          <CardContent className="p-0 space-y-4">
            <div className="space-y-2">
                <div className="flex justify-between items-center text-sm text-muted-foreground">
                    <span>Progress</span>
                    <span>{Math.round(completionPercentage)}%</span>
                </div>
                <Progress value={completionPercentage} className="h-2" indicatorClassName="bg-primary" />
            </div>
            <TodoList todos={todos} onTodoToggle={onTodoToggle} onDeleteTodo={onDeleteTodo} />
          </CardContent>
        </Card>
      </div>
      <div className="space-y-8">
        <Card className="bg-transparent border-none shadow-none">
          <CardHeader className="flex flex-row items-center justify-between p-0 mb-4">
            <CardTitle className="flex items-center gap-3 text-2xl font-bold">
              <CalendarDays className="text-primary" />
              Calendar
            </CardTitle>
            <Button variant="ghost" size="icon" onClick={onAddEventClick} className="text-muted-foreground hover:text-primary">
                <PlusCircle className="h-6 w-6" />
              </Button>
          </CardHeader>
          <CardContent className="p-0">
            <CalendarView events={events} onDateSelect={onDateSelect} selectedDate={selectedDate} />
          </CardContent>
        </Card>
        <EventsView date={selectedDate} events={selectedDateEvents} onDeleteEvent={onDeleteEvent} />
      </div>
    </div>
  );
}

    