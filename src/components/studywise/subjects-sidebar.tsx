'use client';

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Button } from '@/components/ui/button';
import { SheetClose, SheetHeader, SheetTitle } from '@/components/ui/sheet';
import { type Subject } from '@/lib/data';
import { cn } from '@/lib/utils';
import { Menu, PlusCircle, Trash2, Wand2 } from 'lucide-react';
import Link from 'next/link';

interface SubjectsSidebarProps {
  subjects: Subject[];
  onAddSubject: () => void;
  onDeleteSubject: (id: string) => void;
}

export default function SubjectsSidebar({ subjects, onAddSubject, onDeleteSubject }: SubjectsSidebarProps) {
  return (
    <div className="h-full flex flex-col">
       <SheetHeader className="p-4 border-b border-white/10 flex flex-row items-center justify-start gap-4">
          <SheetClose asChild>
            <Button variant="ghost" size="icon">
              <Menu className="h-5 w-5" />
            </Button>
          </SheetClose>
          <SheetTitle className="text-xl font-bold">Menu</SheetTitle>
        </SheetHeader>
      <div className="p-4 space-y-4 flex-1 overflow-y-auto">
        <Accordion type="multiple" defaultValue={['subjects-accordion', 'ai-tools-accordion']} className="w-full">
          <AccordionItem value="subjects-accordion">
            <AccordionTrigger className="text-lg font-semibold text-foreground/80 hover:no-underline hover:text-foreground">Subjects</AccordionTrigger>
            <AccordionContent>
              <div className="space-y-2">
                {subjects.map((subject) => (
                  <div key={subject.id} className="flex items-center justify-between group">
                    <SheetClose asChild>
                      <Link href={`/subject/${subject.id}`} className="flex-1">
                          <div className="flex items-center gap-3 p-2 rounded-md transition-colors hover:bg-white/5">
                          <div className={cn('w-3 h-3 rounded-full', subject.color)} />
                          <span className="font-medium text-foreground/90">{subject.name}</span>
                          </div>
                      </Link>
                    </SheetClose>
                    <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8 opacity-0 group-hover:opacity-100 text-red-500"
                        onClick={(e) => {
                            e.stopPropagation();
                            onDeleteSubject(subject.id);
                        }}
                        >
                        <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                ))}
                 <Button variant="outline" className="w-full mt-2" onClick={onAddSubject}>
                    <PlusCircle className="mr-2 h-4 w-4" />
                    Add Subject
                </Button>
              </div>
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="ai-tools-accordion">
            <AccordionTrigger className="text-lg font-semibold text-foreground/80 hover:no-underline hover:text-foreground">AI Tools</AccordionTrigger>
            <AccordionContent>
                <div className="space-y-2">
                    <SheetClose asChild>
                      <Link href="/ai-timetable" className="flex-1">
                          <div className="flex items-center gap-3 p-2 rounded-md transition-colors hover:bg-white/5">
                            <Wand2 className="w-4 h-4 text-accent" />
                            <span className="font-medium text-foreground/90">AI Time Table</span>
                          </div>
                      </Link>
                    </SheetClose>
                </div>
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </div>
    </div>
  );
}
