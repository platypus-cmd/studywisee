'use client';

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useState } from 'react';
import { type Todo } from '@/lib/data';

interface AddTodoDialogProps {
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
  onAddTodo: (todo: Omit<Todo, 'id' | 'completed'>) => void;
  subjectId: string;
}

export function AddTodoDialog({ isOpen, setIsOpen, onAddTodo, subjectId }: AddTodoDialogProps) {
  const [task, setTask] = useState('');

  const handleSubmit = () => {
    if (task) {
      onAddTodo({ task, subjectId: 'general' });
      setIsOpen(false);
      setTask('');
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogContent className="sm:max-w-md bg-card/80 backdrop-blur-2xl border-white/10">
        <DialogHeader>
          <DialogTitle className="text-2xl text-primary">Add New Task</DialogTitle>
          <DialogDescription>
            What do you need to get done?
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="task" className="text-right">
              Task
            </Label>
            <Input
              id="task"
              value={task}
              onChange={(e) => setTask(e.target.value)}
              className="col-span-3 bg-input"
              placeholder="e.g., Read Chapter 5"
            />
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => setIsOpen(false)}>
            Cancel
          </Button>
          <Button onClick={handleSubmit}>Add Task</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
