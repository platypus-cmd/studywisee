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
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useState } from 'react';
import { type Todo, type Subject } from '@/lib/data';

interface AddTodoDialogProps {
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
  subjects: Subject[];
  onAddTodo: (todo: Omit<Todo, 'id' | 'completed'>) => void;
}

export function AddTodoDialog({ isOpen, setIsOpen, subjects, onAddTodo }: AddTodoDialogProps) {
  const [task, setTask] = useState('');
  const [subjectId, setSubjectId] = useState('');

  const handleSubmit = () => {
    if (task && subjectId) {
      onAddTodo({ task, subjectId });
      setIsOpen(false);
      setTask('');
      setSubjectId('');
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
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="subject" className="text-right">
              Subject
            </Label>
            <Select onValueChange={setSubjectId} value={subjectId}>
              <SelectTrigger className="col-span-3 bg-input">
                <SelectValue placeholder="Select a subject" />
              </SelectTrigger>
              <SelectContent>
                {subjects.map((subject) => (
                  <SelectItem key={subject.id} value={subject.id}>
                    {subject.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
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
