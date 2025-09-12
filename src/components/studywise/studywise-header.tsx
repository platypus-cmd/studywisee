
'use client';

import { useState } from 'react';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Bell, BookOpenCheck, User, Menu } from 'lucide-react';
import NotificationPanel from './notification-panel';
import type { Dispatch, SetStateAction } from 'react';
import type { Notification } from '@/lib/data';
import { useAppContext } from '@/context/app-context';
import { Input } from '../ui/input';
import { Separator } from '../ui/separator';


interface StudywiseHeaderProps {
  notifications: Notification[];
  setNotifications: Dispatch<SetStateAction<Notification[]>>;
}

export default function StudywiseHeader({ notifications, setNotifications }: StudywiseHeaderProps) {
    const { toggleSidebar } = useAppContext();
    const [userName, setUserName] = useState('');
  return (
    <header className="flex-shrink-0 flex items-center justify-between p-4 border-b border-white/10 bg-card/20 flex-wrap gap-4">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" className="md:hidden" onClick={toggleSidebar}>
            <Menu className="h-5 w-5" />
        </Button>

        <div className="flex items-center gap-2">
            <span className="text-base md:text-lg font-medium text-foreground">Welcome{userName ? `, ${userName}` : '!'}</span>
            <Input
                type="text"
                placeholder="Enter name"
                value={userName}
                onChange={(e) => setUserName(e.target.value)}
                className="w-32 md:w-48 bg-transparent border-0 text-base md:text-lg font-medium p-0 h-auto focus:ring-0 text-primary"
            />
        </div>
        
        <Separator orientation="vertical" className="h-8 hidden md:block" />

        <div className="items-center gap-3 hidden md:flex">
            <BookOpenCheck className="w-7 h-7 text-primary" />
            <h1 className="text-lg md:text-xl font-bold text-foreground">StudyWise</h1>
        </div>
      </div>


      <div className="flex items-center gap-2 md:gap-4 ml-auto">
        <div className="items-center gap-3 flex md:hidden">
            <BookOpenCheck className="w-7 h-7 text-primary" />
            <h1 className="text-lg md:text-xl font-bold text-foreground">StudyWise</h1>
        </div>
        <Popover>
          <PopoverTrigger asChild>
            <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-foreground hover:bg-white/10 rounded-full">
              <Bell className="h-5 w-5" />
              {notifications.filter(n => !n.read).length > 0 && <span className="absolute top-2 right-2.5 block h-2 w-2 rounded-full bg-primary ring-2 ring-background" />}
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-80 bg-card/80 backdrop-blur-2xl border-white/10 mr-4">
            <NotificationPanel notifications={notifications} setNotifications={setNotifications} />
          </PopoverContent>
        </Popover>
        <Avatar className="h-9 w-9">
            <AvatarFallback>
              <User className="h-5 w-5" />
            </AvatarFallback>
        </Avatar>
      </div>
    </header>
  );
}



