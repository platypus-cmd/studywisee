
'use client';

import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Bell, BookOpenCheck, User, Menu } from 'lucide-react';
import NotificationPanel from './notification-panel';
import type { Dispatch, SetStateAction } from 'react';
import type { Notification } from '@/lib/data';
import { useAppContext } from '@/context/app-context';
import { Input } from '../ui/input';


interface StudywiseHeaderProps {
  notifications: Notification[];
  setNotifications: Dispatch<SetStateAction<Notification[]>>;
  userName: string;
  onUserNameChange: (name: string) => void;
}

export default function StudywiseHeader({ notifications, setNotifications, userName, onUserNameChange }: StudywiseHeaderProps) {
    const { toggleSidebar } = useAppContext();
  return (
    <header className="flex-shrink-0 flex items-center justify-between p-4 border-b border-white/10 bg-card/20">
      <div className="flex items-center gap-3">
        <Button variant="ghost" size="icon" className="md:hidden" onClick={toggleSidebar}>
            <Menu className="h-5 w-5" />
        </Button>
        <BookOpenCheck className="w-7 h-7 text-primary" />
        <h1 className="text-xl font-bold text-foreground">StudyWise</h1>
      </div>
      <div className="hidden md:flex items-center gap-2">
        <span className="text-lg font-medium text-foreground">Welcome{userName ? `,` : '!'}</span>
         <Input
            type="text"
            placeholder="Enter your name"
            value={userName}
            onChange={(e) => onUserNameChange(e.target.value)}
            className="w-48 bg-transparent border-0 text-lg font-medium p-0 h-auto focus:ring-0 text-primary"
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
