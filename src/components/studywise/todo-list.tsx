import { Card } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { type Todo } from '@/lib/data';
import { cn } from '@/lib/utils';

interface TodoListProps {
  todos: Todo[];
  onTodoToggle: (id: string) => void;
}

export default function TodoList({ todos, onTodoToggle }: TodoListProps) {
  return (
    <Card className="bg-card/50 border-white/10">
      <div className="space-y-2 p-4">
        {todos.length > 0 ? (
          todos.map(todo => (
            <div
              key={todo.id}
              className="flex items-center p-3 rounded-md transition-colors hover:bg-white/5"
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
                  'text-sm font-medium leading-none cursor-pointer',
                  todo.completed ? 'line-through text-muted-foreground' : 'text-foreground'
                )}
              >
                {todo.task}
              </label>
            </div>
          ))
        ) : (
          <p className="text-muted-foreground text-center p-4">Your to-do list is empty. Add a task to get started!</p>
        )}
      </div>
    </Card>
  );
}
