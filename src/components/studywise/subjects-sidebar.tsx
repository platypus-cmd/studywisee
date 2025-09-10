'use client';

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
      {/* Menu content is now empty */}
    </div>
  );
}
