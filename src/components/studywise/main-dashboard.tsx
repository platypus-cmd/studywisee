import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ListTodo, CalendarDays } from 'lucide-react';
import CalendarView from './calendar-view';
import TodoList from './todo-list';
import { type Todo, type CalendarEvent } from '@/lib/data';

interface MainDashboardProps {
  todos: Todo[];
  onTodoToggle: (id: string) => void;
  events: CalendarEvent[];
  onDateSelect: (date: Date | undefined) => void;
}

export default function MainDashboard({ todos, onTodoToggle, events, onDateSelect }: MainDashboardProps) {
  return (
    <div className="space-y-8">
      <Card className="bg-transparent border-none shadow-none">
        <CardHeader className="flex flex-row items-center justify-between p-0 mb-4">
          <CardTitle className="flex items-center gap-3 text-2xl font-bold">
            <ListTodo className="text-primary" />
            Daily To-Do List
          </CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <TodoList todos={todos} onTodoToggle={onTodoToggle} />
        </CardContent>
      </Card>
      <Card className="bg-transparent border-none shadow-none">
        <CardHeader className="flex flex-row items-center justify-between p-0 mb-4">
          <CardTitle className="flex items-center gap-3 text-2xl font-bold">
            <CalendarDays className="text-primary" />
            Calendar
          </CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <CalendarView events={events} onDateSelect={onDateSelect} />
        </CardContent>
      </Card>
    </div>
  );
}
