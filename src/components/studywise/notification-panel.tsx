'use client';

import { BellRing, Check, Clock, CalendarClock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { type Notification } from '@/lib/data';
import { cn } from '@/lib/utils';
import type { Dispatch, SetStateAction } from 'react';

interface NotificationPanelProps {
  notifications: Notification[];
  setNotifications: Dispatch<SetStateAction<Notification[]>>;
}

export default function NotificationPanel({ notifications, setNotifications }: NotificationPanelProps) {
  const handleMarkAsRead = (id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  };
  
  const handleMarkAllAsRead = () => {
    setNotifications(prev => prev.map(n => ({...n, read: true})));
  }

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <Card className="border-none bg-transparent shadow-none">
      <CardHeader className="p-4">
        <div className="flex justify-between items-center">
            <CardTitle className="text-lg">Notifications</CardTitle>
            {unreadCount > 0 && <span className="text-xs bg-primary text-primary-foreground font-bold py-1 px-2 rounded-full">{unreadCount} Unread</span>}
        </div>
        <CardDescription>Reminders for your tasks and events.</CardDescription>
      </CardHeader>
      <CardContent className="p-0 max-h-80 overflow-y-auto">
        <div className="flex flex-col gap-3 p-4">
          {notifications.map((notification) => (
            <div
              key={notification.id}
              className={cn(
                'flex items-start gap-4 p-3 rounded-lg transition-colors',
                !notification.read ? 'bg-primary/10' : 'bg-transparent'
              )}
            >
              <div className="mt-1">
                {notification.type === 'event' ? (
                    <BellRing className="h-5 w-5 text-accent" />
                ) : notification.type === 'task' ? (
                    <Clock className="h-5 w-5 text-orange-400" />
                ) : (
                    <CalendarClock className="h-5 w-5 text-red-500" />
                )}
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium leading-none">
                  {notification.message}
                </p>
                <p className="text-xs text-muted-foreground mt-1">
                  {notification.time}
                </p>
              </div>
              {!notification.read && (
                 <Button variant="ghost" size="icon" className="h-7 w-7" onClick={() => handleMarkAsRead(notification.id)}>
                    <Check className="h-4 w-4" />
                </Button>
              )}
            </div>
          ))}
           {notifications.length === 0 && <p className="text-center text-muted-foreground py-8">No new notifications.</p>}
        </div>
      </CardContent>
      <CardFooter className="p-4 border-t border-white/10">
        <Button
            className="w-full"
            variant="outline"
            onClick={handleMarkAllAsRead}
            disabled={unreadCount === 0}
        >
          <Check className="mr-2 h-4 w-4" />
          Mark all as read
        </Button>
      </CardFooter>
    </Card>
  );
}
