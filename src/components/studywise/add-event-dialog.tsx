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
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { useState } from 'react';
import { type CalendarEvent } from '@/lib/data';

interface AddEventDialogProps {
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
  date: Date | undefined;
  onAddEvent: (event: Omit<CalendarEvent, 'id'>) => void;
}

const colorOptions = [
  { id: 'teal', value: 'bg-teal-500', label: 'Teal' },
  { id: 'purple', value: 'bg-purple-500', label: 'Purple' },
  { id: 'orange', value: 'bg-orange-500', label: 'Orange' },
  { id: 'blue', value: 'bg-blue-500', label: 'Blue' },
  { id: 'red', value: 'bg-red-500', label: 'Red' },
];

export function AddEventDialog({ isOpen, setIsOpen, date, onAddEvent }: AddEventDialogProps) {
  const [title, setTitle] = useState('');
  const [color, setColor] = useState(colorOptions[0].value);

  const handleSubmit = () => {
    if (title && date) {
      onAddEvent({ title, date, color });
      setIsOpen(false);
      setTitle('');
      setColor(colorOptions[0].value);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogContent className="sm:max-w-md bg-card/80 backdrop-blur-2xl border-white/10">
        <DialogHeader>
          <DialogTitle className="text-2xl text-primary">Add New Event</DialogTitle>
          <DialogDescription>
            Add a new event for {date?.toLocaleDateString()}.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="title" className="text-right">
              Title
            </Label>
            <Input
              id="title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="col-span-3 bg-input"
            />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label className="text-right">Color</Label>
            <RadioGroup
              defaultValue={color}
              onValueChange={setColor}
              className="col-span-3 flex gap-4"
            >
              {colorOptions.map((option) => (
                <div key={option.id} className="flex items-center space-x-2">
                  <RadioGroupItem value={option.value} id={option.id} />
                  <Label htmlFor={option.id} className="flex items-center gap-2">
                    <div className={`w-4 h-4 rounded-full ${option.value}`}></div>
                    {option.label}
                  </Label>
                </div>
              ))}
            </RadioGroup>
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => setIsOpen(false)}>
            Cancel
          </Button>
          <Button onClick={handleSubmit}>Add Event</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
