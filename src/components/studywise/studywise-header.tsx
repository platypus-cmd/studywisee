'use client';

import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Bell, BookOpenCheck } from 'lucide-react';
import NotificationPanel from './notification-panel';
import { useState } from 'react';

export default function StudywiseHeader() {
  const [userName, setUserName] = useState('');
  const [isEditing, setIsEditing] = useState(false);

  return (
    <header className="flex-shrink-0 flex items-center justify-between p-4 border-b border-white/10 bg-card/20">
      <div className="flex items-center gap-3">
        <BookOpenCheck className="w-7 h-7 text-primary" />
        <h1 className="text-xl font-bold text-foreground">StudyWise</h1>
      </div>
      <div className="flex-1 flex items-center justify-center gap-2">
        <span className="text-lg font-medium text-foreground">Welcome!</span>
        <Input
          type="text"
          placeholder="Enter your name"
          value={userName}
          onChange={(e) => setUserName(e.target.value)}
          className="w-48 bg-input border-0 focus:ring-2 focus:ring-primary"
        />
      </div>
      <div className="flex items-center gap-4">
        <Popover>
          <PopoverTrigger asChild>
            <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-foreground hover:bg-white/10 rounded-full">
              <Bell className="h-5 w-5" />
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-80 bg-card/80 backdrop-blur-2xl border-white/10 mr-4">
            <NotificationPanel />
          </PopoverContent>
        </Popover>
        <Avatar className="h-9 w-9">
            <AvatarImage src="https://i.pravatar.cc/150?u=a042581f4e29026704d" alt="User avatar" />
            <AvatarFallback>U</AvatarFallback>
        </Avatar>
      </div>
    </header>
  );
}
