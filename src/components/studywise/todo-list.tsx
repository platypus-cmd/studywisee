import { Card } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { type Todo } from '@/lib/data';
import { cn } from '@/lib/utils';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { MoreVertical, Trash2 } from 'lucide-react';
import { Button } from '../ui/button';

interface TodoListProps {
  todos: Todo[];
  onTodoToggle: (id: string) => void;
  onDeleteTodo: (id: string) => void;
}

export default function TodoList({ todos, onTodoToggle, onDeleteTodo }: TodoListProps) {
  return (
    <Card className="bg-card/50 border-white/10">
      <div className="space-y-2 p-4">
        {todos.length > 0 ? (
          todos.map(todo => (
            <div
              key={todo.id}
              className="flex items-center p-3 rounded-md transition-colors hover:bg-white/5 group"
            >
              <Checkbox
                id={todo.id}
                checked={todo.completed}
                onCheckedChange={() => onTodoToggle(todo.id)}
                className="w-5 h-5 mr-4"
              />
              <label
                htmlFor={todo.id}
                className={cn(
                  'flex-1 text-sm font-medium leading-none cursor-pointer',
                  todo.completed ? 'line-through text-muted-foreground' : 'text-foreground'
                )}
              >
                {todo.task}
              </label>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="icon" className="h-8 w-8 opacity-0 group-hover:opacity-100">
                    <MoreVertical className="h-4 w-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem
                    className="text-red-500"
                    onClick={() => onDeleteTodo(todo.id)}
                  >
                    <Trash2 className="mr-2 h-4 w-4" />
                    Delete
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          ))
        ) : (
          <p className="text-muted-foreground text-center p-4">Your to-do list is empty. Add a task to get started!</p>
        )}
      </div>
    </Card>
  );
}
