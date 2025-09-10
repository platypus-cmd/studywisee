import { BookCopy, PlusCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { type Subject } from '@/lib/data';
import { cn } from '@/lib/utils';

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
      <nav className="flex-1 flex flex-col gap-2">
        {subjects.map(subject => (
          <button
            key={subject.id}
            onClick={() => onSelectSubject(subject.id)}
            className={cn(
              'w-full text-left p-3 rounded-lg transition-colors duration-200',
              selectedSubjectId === subject.id
                ? 'bg-primary/20 text-primary-foreground'
                : 'hover:bg-white/5 text-muted-foreground hover:text-foreground'
            )}
          >
            <div className="flex justify-between items-center mb-2">
              <span className="font-medium text-sm">{subject.name}</span>
              <span className="text-xs font-mono">{subject.progress}%</span>
            </div>
            <Progress value={subject.progress} className="h-1.5" indicatorClassName={subject.color} />
          </button>
        ))}
      </nav>
      <div className="mt-auto">
        {/* Placeholder for settings or profile */}
      </div>
    </div>
  );
}
