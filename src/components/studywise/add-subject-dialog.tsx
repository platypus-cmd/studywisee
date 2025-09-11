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
import { Textarea } from '@/components/ui/textarea';
import { useState } from 'react';
import { type Subject } from '@/lib/data';

interface AddSubjectDialogProps {
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
  onAddSubject: (subject: Omit<Subject, 'id' | 'progress' | 'color'>) => void;
}

export function AddSubjectDialog({ isOpen, setIsOpen, onAddSubject }: AddSubjectDialogProps) {
  const [name, setName] = useState('');
  const [syllabus, setSyllabus] = useState('');

  const handleSubmit = () => {
    if (name && syllabus) {
      onAddSubject({ name, syllabus });
      setIsOpen(false);
      setName('');
      setSyllabus('');
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogContent className="sm:max-w-md bg-card/80 backdrop-blur-2xl border-white/10">
        <DialogHeader>
          <DialogTitle className="text-2xl text-primary">Add New Subject</DialogTitle>
          <DialogDescription>
            Add a new subject to your study plan.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="name" className="text-right">
              Name
            </Label>
            <Input
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="col-span-3 bg-input"
              placeholder="e.g., Quantum Physics"
            />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="syllabus" className="text-right">
              Syllabus
            </Label>
            <Textarea
              id="syllabus"
              value={syllabus}
              onChange={(e) => setSyllabus(e.target.value)}
              className="col-span-3 bg-input"
              placeholder="Enter topics, chapters, etc."
            />
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => setIsOpen(false)}>
            Cancel
          </Button>
          <Button onClick={handleSubmit}>Add Subject</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
