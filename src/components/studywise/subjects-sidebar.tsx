'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { type Subject } from '@/lib/data';
import { cn } from '@/lib/utils';
import { SheetClose, SheetHeader, SheetTitle } from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { Menu, PlusCircle, MoreVertical, Trash2 } from 'lucide-react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';

interface SubjectsSidebarProps {
  subjects: Subject[];
  onAddSubjectClick: () => void;
  onDeleteSubject: (id: string) => void;
}

export default function SubjectsSidebar({ subjects, onAddSubjectClick, onDeleteSubject }: SubjectsSidebarProps) {
  const pathname = usePathname();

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
      <div className="p-4 space-y-4">
        <Accordion type="single" collapsible defaultValue="item-1">
          <AccordionItem value="item-1" className="border-b-0">
            <AccordionTrigger className="text-base font-medium hover:no-underline">Subjects</AccordionTrigger>
            <AccordionContent>
              <div className="space-y-2 pt-2">
                <nav className="flex flex-col gap-1">
                  {subjects.map((subject) => (
                    <div key={subject.id} className="flex items-center justify-between group">
                      <SheetClose asChild>
                        <Link
                          href={`/subject/${subject.id}`}
                          className={cn(
                            'flex-1 px-3 py-2 rounded-md text-sm font-medium transition-colors',
                            pathname === `/subject/${subject.id}`
                              ? 'bg-primary text-primary-foreground'
                              : 'hover:bg-accent hover:text-accent-foreground'
                          )}
                        >
                          {subject.name}
                        </Link>
                      </SheetClose>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon" className="h-8 w-8 opacity-0 group-hover:opacity-100">
                            <MoreVertical className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem
                            className="text-red-500"
                            onClick={() => onDeleteSubject(subject.id)}
                          >
                            <Trash2 className="mr-2 h-4 w-4" />
                            Delete
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>
                  ))}
                </nav>
                <Button variant="ghost" className="w-full justify-start gap-2 text-muted-foreground" onClick={onAddSubjectClick}>
                  <PlusCircle className="h-5 w-5" />
                  Add Subject
                </Button>
              </div>
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </div>
    </div>
  );
}
