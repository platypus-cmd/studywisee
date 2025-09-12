
'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Menu } from 'lucide-react';
import { useAppContext } from '@/context/app-context';
import { Input } from '../ui/input';
import { Separator } from '../ui/separator';


export default function StudywiseHeader() {
    const { toggleSidebar } = useAppContext();
    const [userName, setUserName] = useState('');
  return (
    <header className="flex-shrink-0 flex items-center justify-between p-4 flex-wrap gap-4 border-b border-white/10">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" className="md:hidden" onClick={toggleSidebar}>
            <Menu className="h-5 w-5" />
        </Button>
      </div>

      <div className="flex items-center gap-2">
            <span className="text-lg font-medium text-foreground">Welcome!</span>
            <Input
                type="text"
                placeholder="Enter name"
                value={userName}
                onChange={(e) => setUserName(e.target.value)}
                className="w-48 bg-transparent border-0 text-lg font-medium p-0 h-auto focus:ring-0 text-primary"
            />
        </div>
    </header>
  );
}



