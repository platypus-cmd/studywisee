'use client';

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Button } from '@/components/ui/button';
import { SheetClose } from '@/components/ui/sheet';
import { type Subject } from '@/lib/data';
import { cn } from '@/lib/utils';
import { Menu, PlusCircle, Trash2, Wand2 } from 'lucide-react';
import Link from 'next/link';
import { useIsMobile } from '@/hooks/use-mobile';
import React from 'react';

interface SubjectsSidebarProps {
  subjects: Subject[];
  onAddSubject: () => void;
  onDeleteSubject: (id: string) => void;
}

export default function SubjectsSidebar({ subjects, onAddSubject, onDeleteSubject }: SubjectsSidebarProps) {
  const isMobile = useIsMobile();
  
  const CloseWrapper = React.useMemo(() => {
    if (isMobile === undefined) {
      return ({ children }: { children: React.ReactNode }) => <>{children}</>;
    }
    return isMobile ? SheetClose : ({ children }: { children: React.ReactNode }) => <>{children}</>;
  }, [isMobile]);
  
  return (
    <div className="h-full flex flex-col">
       <div className="p-4 border-b border-white/10 flex-row items-center justify-start gap-4 md:hidden">
          <CloseWrapper>
            <Button variant="ghost" size="icon">
              <Menu className="h-5 w-5" />
            </Button>
          </CloseWrapper>
          <h2 className="text-xl font-bold inline-block">Menu</h2>
        </div>
        <div className="hidden md:flex p-4 border-b border-white/10 items-center justify-start gap-4">
             <h2 className="text-xl font-bold">Menu</h2>
        </div>
      <div className="p-4 space-y-4 flex-1 overflow-y-auto">
        <Accordion type="multiple" defaultValue={['subjects-accordion']} className="w-full">
          <AccordionItem value="subjects-accordion">
            <AccordionTrigger className="text-lg font-semibold text-foreground/80 hover:no-underline">Subjects</AccordionTrigger>
            <AccordionContent>
              <div className="space-y-2">
                {subjects.map((subject) => (
                  <div key={subject.id} className="group">
                    <div className="flex items-center justify-between">
                      <CloseWrapper>
                        <Link href={`/subject/${subject.id}`} className="flex-1">
                            <div className="flex items-center gap-3 p-2 rounded-md transition-colors hover:bg-white/5">
                            <div className={cn('w-3 h-3 rounded-full', subject.color)} />
                            <span className="font-medium text-foreground/90">{subject.name}</span>
                            </div>
                        </Link>
                      </CloseWrapper>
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
                  </div>
                ))}
                  <Button variant="outline" className="w-full mt-4" onClick={onAddSubject}>
                      <PlusCircle className="mr-2 h-4 w-4" />
                      Add Subject
                  </Button>
              </div>
            </AccordionContent>
          </AccordionItem>
        </Accordion>
        <div className="space-y-2">
            <CloseWrapper>
              <Link href="/ai-timetable" className="flex-1">
                  <div className="flex items-center gap-3 p-2 rounded-md transition-colors hover:bg-white/5">
                    <Wand2 className="w-4 h-4 text-accent" />
                    <span className="font-medium text-foreground/90">AI Time Table</span>
                  </div>
              </Link>
            </CloseWrapper>
        </div>
      </div>
    </div>
  );
}
