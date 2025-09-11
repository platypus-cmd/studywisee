import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { CalendarIcon, MoreVertical, Trash2 } from 'lucide-react';
import { type CalendarEvent } from '@/lib/data';
import { cn } from '@/lib/utils';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { Button } from '../ui/button';

interface EventsViewProps {
  date: Date | undefined;
  events: CalendarEvent[];
  onDeleteEvent: (id: string) => void;
}

export default function EventsView({ date, events, onDeleteEvent }: EventsViewProps) {
  const formattedDate = date
    ? new Intl.DateTimeFormat('en-US', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      }).format(date)
    : '';

  return (
    <Card className="bg-card/50 border-white/10">
      <CardHeader>
        <CardTitle className="flex items-center gap-3 text-lg">
          <CalendarIcon className="text-primary h-5 w-5" />
          Events for {formattedDate}
        </CardTitle>
      </CardHeader>
      <CardContent>
        {events.length > 0 ? (
          <ul className="space-y-1">
            {events.map(event => (
              <li key={event.id} className="flex items-center gap-3 p-2 rounded-md transition-colors hover:bg-white/5 group">
                <div className={cn('w-3 h-3 rounded-full', event.color)} />
                <span className="font-medium flex-1">{event.title}</span>
                <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="icon" className="h-8 w-8 opacity-0 group-hover:opacity-100">
                    <MoreVertical className="h-4 w-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem
                    className="text-red-500"
                    onClick={() => onDeleteEvent(event.id)}
                  >
                    <Trash2 className="mr-2 h-4 w-4" />
                    Delete
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-muted-foreground text-sm">No events scheduled for this day.</p>
        )}
      </CardContent>
    </Card>
  );
}
