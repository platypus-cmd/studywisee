import { BookCopy, PlusCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { type Subject } from '@/lib/data';
import { cn } from '@/lib/utils';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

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
      <Accordion 
        type="single" 
        collapsible 
        className="flex-1 flex flex-col gap-2"
        value={selectedSubjectId}
        onValueChange={(value) => {
          if (value) {
            onSelectSubject(value);
          }
        }}
      >
        {subjects.map(subject => (
          <AccordionItem key={subject.id} value={subject.id} className="border-none">
            <AccordionTrigger
              className={cn(
                'w-full text-left p-3 rounded-lg transition-colors duration-200 hover:no-underline',
                selectedSubjectId === subject.id
                  ? 'bg-primary/20 text-primary-foreground'
                  : 'hover:bg-white/5 text-muted-foreground hover:text-foreground'
              )}
            >
              <div className="w-full">
                <div className="flex justify-between items-center mb-2">
                  <span className="font-medium text-sm">{subject.name}</span>
                  <span className="text-xs font-mono">{subject.progress}%</span>
                </div>
                <Progress value={subject.progress} className="h-1.5" indicatorClassName={subject.color} />
              </div>
            </AccordionTrigger>
            <AccordionContent className="p-3 mt-1 rounded-lg bg-white/5 text-xs text-muted-foreground">
              <p className="font-bold mb-2">Syllabus:</p>
              {subject.syllabus}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
      <div className="mt-auto">
        {/* Placeholder for settings or profile */}
      </div>
    </div>
  );
}
