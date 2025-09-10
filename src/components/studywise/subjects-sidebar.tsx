'use client';

import { BookCopy, PlusCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { type Subject } from '@/lib/data';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

interface SubjectsSidebarProps {
  subjects: Subject[];
  selectedSubjectId: string;
  onSelectSubject: (id: string) => void;
}

export default function SubjectsSidebar({ subjects, selectedSubjectId, onSelectSubject }: SubjectsSidebarProps) {
  return (
    <div className="h-full flex flex-col p-4">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-semibold tracking-tight">Subjects</h2>
        <Button variant="ghost" size="icon" className="w-7 h-7 text-muted-foreground hover:text-primary">
          <PlusCircle className="h-5 w-5" />
        </Button>
      </div>
      <Select onValueChange={onSelectSubject} value={selectedSubjectId}>
        <SelectTrigger className="w-full bg-input">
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
      <div className="mt-auto">
        {/* Placeholder for settings or profile */}
      </div>
    </div>
  );
}
