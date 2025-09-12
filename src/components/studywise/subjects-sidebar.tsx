
'use client';

import { Book, PlusCircle, Trash2, Wand2, ChevronDown, X } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from '@/components/ui/sheet';
import { useIsMobile } from '@/hooks/use-mobile';
import { useAppContext } from '@/context/app-context';
import { cn } from '@/lib/utils';
import { usePathname } from 'next/navigation';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import { useState } from 'react';
import { SheetClose } from '../ui/sheet';
import { Separator } from '../ui/separator';
import { Progress } from '../ui/progress';

export default function SubjectsSidebar() {
  const { subjects, todos, deleteSubject, onAddSubjectClick, isSidebarOpen, setSidebarOpen } = useAppContext();
  const isMobile = useIsMobile();
  const pathname = usePathname();
  const [isSubjectsOpen, setIsSubjectsOpen] = useState(true);
  const [isTimetableOpen, setIsTimetableOpen] = useState(true);

  const CloseWrapper = ({ children }: { children: React.ReactNode }) => {
      if (isMobile) {
          return <SheetClose asChild>{children}</SheetClose>
      }
      return <>{children}</>
  };

  const SidebarHeader = () => (
    <div className="p-4 border-b border-white/10 flex-row items-center justify-between">
      <h2 className="text-lg font-bold">Menu</h2>
      {isMobile && (
        <SheetClose asChild>
          <Button variant="ghost" size="icon">
            <X className="h-5 w-5" />
          </Button>
        </SheetClose>
      )}
    </div>
  );

  const content = (
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        <Collapsible open={isSubjectsOpen} onOpenChange={setIsSubjectsOpen}>
            <CollapsibleTrigger className="w-full flex items-center justify-between font-bold text-lg">
              Subjects
              <ChevronDown className={cn("h-5 w-5 transition-transform", isSubjectsOpen && "rotate-180")} />
            </CollapsibleTrigger>
            <CollapsibleContent className="mt-2 space-y-2">
                <nav className="space-y-4">
                {subjects.map(subject => {
                  const subjectTodos = todos.filter(todo => todo.subjectId === subject.id);
                  const completedTodos = subjectTodos.filter(todo => todo.completed).length;
                  const totalTodos = subjectTodos.length;
                  const completionPercentage = totalTodos > 0 ? (completedTodos / totalTodos) * 100 : 0;
                  
                  return (
                    <div key={subject.id} className="space-y-2">
                      <div className="flex items-center group">
                        <CloseWrapper>
                          <Link href={`/subject/${subject.id}`} passHref className='flex-1'>
                              <Button
                              variant={pathname === `/subject/${subject.id}` ? "secondary" : "ghost"}
                              className="w-full justify-start gap-3"
                              >
                              <div className={cn("w-3 h-3 rounded-full", subject.color)} />
                              <span className="flex-1 truncate text-left">{subject.name}</span>
                              </Button>
                          </Link>
                        </CloseWrapper>
                        <Button
                            variant="ghost"
                            size="icon"
                            className="h-7 w-7 text-muted-foreground opacity-0 group-hover:opacity-100"
                            onClick={(e) => {
                              e.preventDefault();
                              e.stopPropagation();
                              deleteSubject(subject.id);
                            }}
                        >
                            <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                      <div className="px-4">
                        <Progress value={completionPercentage} className="h-1" indicatorClassName={subject.color} />
                      </div>
                    </div>
                  )
                })}
                </nav>
                <Button variant="outline" className="w-full" onClick={onAddSubjectClick}>
                    <PlusCircle className="mr-2 h-4 w-4" />
                    Add Subject
                </Button>
            </CollapsibleContent>
        </Collapsible>
        
        <Separator className="bg-white/10" />

        <Collapsible open={isTimetableOpen} onOpenChange={setIsTimetableOpen}>
            <CollapsibleTrigger className="w-full flex items-center justify-between font-bold text-lg">
                Time Table
                <ChevronDown className={cn("h-5 w-5 transition-transform", isTimetableOpen && "rotate-180")} />
            </CollapsibleTrigger>
            <CollapsibleContent className="mt-2 space-y-2">
                <CloseWrapper>
                    <Link href="/ai-timetable" passHref>
                        <Button variant="ghost" className="w-full justify-start">
                            <Wand2 className="mr-2 h-4 w-4" />
                            AI Timetable
                        </Button>
                    </Link>
                </CloseWrapper>
            </CollapsibleContent>
        </Collapsible>
      </div>
  );

  if (isMobile === undefined) return <aside className="w-80 border-r border-white/10 hidden md:flex flex-col"><div className="p-4 border-b border-white/10"><h2 className="text-lg font-bold">Menu</h2></div></aside>;

  if (isMobile) {
    return (
      <Sheet open={isSidebarOpen} onOpenChange={setSidebarOpen}>
        <SheetContent side="left" className="p-0 w-80 bg-card/95 backdrop-blur-xl border-r-white/10 flex flex-col">
          <SheetHeader className="p-4 border-b border-white/10 flex-row items-center justify-between">
            <SheetTitle className="text-lg font-bold">Menu</SheetTitle>
            <SheetClose asChild>
              <Button variant="ghost" size="icon">
                <X className="h-5 w-5" />
              </Button>
            </SheetClose>
          </SheetHeader>
          {content}
        </SheetContent>
      </Sheet>
    );
  }

  return (
    <aside className="w-80 border-r border-white/10 hidden md:flex flex-col">
       <div className="p-4 border-b border-white/10"><h2 className="text-lg font-bold">Menu</h2></div>
       {content}
    </aside>
  );
}
