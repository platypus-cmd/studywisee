'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { type Subject } from '@/lib/data';
import { cn } from '@/lib/utils';
import { SheetClose, SheetHeader, SheetTitle } from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { Menu } from 'lucide-react';

interface SubjectsSidebarProps {
  subjects: Subject[];
}

export default function SubjectsSidebar({ subjects }: SubjectsSidebarProps) {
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
        <div className="space-y-2">
          <nav className="flex flex-col gap-1">
            {subjects.map((subject) => (
              <SheetClose asChild key={subject.id}>
                <Link
                  href={`/subject/${subject.id}`}
                  className={cn(
                    'px-3 py-2 rounded-md text-sm font-medium transition-colors',
                    pathname === `/subject/${subject.id}`
                      ? 'bg-primary text-primary-foreground'
                      : 'hover:bg-accent hover:text-accent-foreground'
                  )}
                >
                  {subject.name}
                </Link>
              </SheetClose>
            ))}
          </nav>
        </div>
      </div>
    </div>
  );
}
