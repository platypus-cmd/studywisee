import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { CalendarIcon } from 'lucide-react';
import { type CalendarEvent } from '@/lib/data';
import { cn } from '@/lib/utils';

interface EventsViewProps {
  date: Date | undefined;
  events: CalendarEvent[];
}

export default function EventsView({ date, events }: EventsViewProps) {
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
          <ul className="space-y-3">
            {events.map(event => (
              <li key={event.id} className="flex items-center gap-3">
                <div className={cn('w-3 h-3 rounded-full', event.color)} />
                <span className="font-medium">{event.title}</span>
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
