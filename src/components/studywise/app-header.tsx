
'use client';

import { BookOpenCheck, Bell, User, Menu } from 'lucide-react';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import NotificationPanel from './notification-panel';
import type { Dispatch, SetStateAction } from 'react';
import type { Notification } from '@/lib/data';
import { useAppContext } from '@/context/app-context';

interface AppHeaderProps {
  notifications: Notification[];
  setNotifications: Dispatch<SetStateAction<Notification[]>>;
}

export default function AppHeader({ notifications, setNotifications }: AppHeaderProps) {
  const { toggleSidebar } = useAppContext();
  return (
    <div className="flex items-center justify-between p-4 border-b border-white/10 bg-card/20">
      <div className="flex items-center gap-3">
        <Button variant="ghost" size="icon" className="md:hidden" onClick={toggleSidebar}>
          <Menu className="h-5 w-5" />
        </Button>
        <BookOpenCheck className="w-7 h-7 text-primary" />
        <h1 className="text-xl font-bold text-foreground">StudyWise</h1>
      </div>
      <div className="flex items-center gap-4">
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
    </div>
  );
}
