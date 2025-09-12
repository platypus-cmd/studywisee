'use client';

import { Book, PlusCircle, Trash2, Wand2, Menu } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import {
  Sheet,
  SheetContent,
  SheetClose,
} from '@/components/ui/sheet';
import { useIsMobile } from '@/hooks/use-mobile';
import { useAppContext } from '@/context/app-context';
import { cn } from '@/lib/utils';
import { usePathname } from 'next/navigation';

export default function SubjectsSidebar() {
  const { subjects, deleteSubject, onAddSubjectClick, isSidebarOpen, setSidebarOpen } = useAppContext();
  const isMobile = useIsMobile();
  const pathname = usePathname();

  const CloseWrapper = isMobile ? SheetClose : ({ children }: { children: React.ReactNode }) => <>{children}</>;

  const content = (
    <div className="h-full flex flex-col">
       <div className="p-4 border-b border-white/10 flex items-center justify-between">
          <h2 className="text-lg font-bold">Subjects</h2>
        </div>

      <div className="flex-1 overflow-y-auto">
        <nav className="p-4 space-y-2">
          {subjects.map(subject => (
            <CloseWrapper key={subject.id}>
              <Link href={`/subject/${subject.id}`} passHref>
                <Button
                  variant={pathname === `/subject/${subject.id}` ? "secondary" : "ghost"}
                  className="w-full justify-start gap-3 group"
                >
                  <div className={cn("w-3 h-3 rounded-full", subject.color)} />
                  <span className="flex-1 truncate">{subject.name}</span>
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
                </Button>
              </Link>
            </CloseWrapper>
          ))}
        </nav>
      </div>

      <div className="p-4 border-t border-white/10 space-y-2">
        <Button variant="outline" className="w-full" onClick={onAddSubjectClick}>
          <PlusCircle className="mr-2 h-4 w-4" />
          Add Subject
        </Button>
        <CloseWrapper>
            <Link href="/ai-timetable" passHref>
                <Button variant="ghost" className="w-full">
                    <Wand2 className="mr-2" />
                    AI Timetable
                </Button>
            </Link>
        </CloseWrapper>
      </div>
    </div>
  );

  if (isMobile) {
    return (
      <Sheet open={isSidebarOpen} onOpenChange={setSidebarOpen}>
        <SheetContent side="left" className="p-0 w-80 bg-card/95 backdrop-blur-xl border-r-white/10">
          {content}
        </SheetContent>
      </Sheet>
    );
  }

  return (
    <aside className="w-80 border-r border-white/10">
      {content}
    </aside>
  );
}
