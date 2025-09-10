'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { type Subject } from '@/lib/data';
import { cn } from '@/lib/utils';
import { SheetClose } from '@/components/ui/sheet';

interface SubjectsSidebarProps {
  subjects: Subject[];
}

export default function SubjectsSidebar({ subjects }: SubjectsSidebarProps) {
  const pathname = usePathname();

  return (
    <div className="h-full flex flex-col p-4">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-semibold tracking-tight">Menu</h2>
      </div>
      <div className="space-y-4">
        <div className="space-y-2">
          <h3 className="text-sm font-medium">Subjects</h3>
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
