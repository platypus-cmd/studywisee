'use client';

import { SheetClose, SheetHeader, SheetTitle } from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { Menu } from 'lucide-react';

export default function SubjectsSidebar() {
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
      </div>
    </div>
  );
}
