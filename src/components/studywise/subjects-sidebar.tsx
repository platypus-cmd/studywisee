'use client';

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { type Subject } from '@/lib/data';

interface SubjectsSidebarProps {
  subjects: Subject[];
  selectedSubjectId: string;
  onSelectSubject: (id: string) => void;
}

export default function SubjectsSidebar({ subjects, selectedSubjectId, onSelectSubject }: SubjectsSidebarProps) {
  return (
    <div className="h-full flex flex-col p-4">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-semibold tracking-tight">Menu</h2>
      </div>
      <div className="space-y-4">
        <div className="space-y-2">
          <h3 className="text-sm font-medium">Subjects</h3>
          <Select onValueChange={onSelectSubject} value={selectedSubjectId}>
            <SelectTrigger className="w-full">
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
    </div>
  );
}
