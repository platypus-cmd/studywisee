'use client';

import { Calendar } from '@/components/ui/calendar';
import { Card } from '@/components/ui/card';
import { useState, useMemo } from 'react';
import { type CalendarEvent } from '@/lib/data';

interface CalendarViewProps {
  events: CalendarEvent[];
  onDateSelect: (date: Date | undefined) => void;
}

export default function CalendarView({ events, onDateSelect }: CalendarViewProps) {
  const [date, setDate] = useState<Date | undefined>(new Date());

  const eventsByDate = useMemo(() => {
    const map = new Map<string, CalendarEvent[]>();
    events.forEach(event => {
      const dateKey = event.date.toDateString();
      if (!map.has(dateKey)) {
        map.set(dateKey, []);
      }
      map.get(dateKey)?.push(event);
    });
    return map;
  }, [events]);

  return (
    <Card className="bg-card/50 border-white/10 p-0 md:p-4 flex justify-center">
      <Calendar
        mode="single"
        selected={date}
        onSelect={(day) => {
            setDate(day);
            onDateSelect(day);
        }}
        className="rounded-md"
        components={{
          DayContent: ({ date }) => {
            const dateKey = date.toDateString();
            const dayEvents = eventsByDate.get(dateKey);
            return (
              <div className="relative w-full h-full flex items-center justify-center">
                <span>{date.getDate()}</span>
                {dayEvents && (
                  <div className="absolute bottom-1 w-full flex justify-center items-center gap-0.5">
                    {dayEvents.slice(0, 3).map((event, index) => (
                      <div key={index} className={`w-1.5 h-1.5 rounded-full ${event.color}`} />
                    ))}
                  </div>
                )}
              </div>
            );
          },
        }}
        disabled={(date) => date < new Date(new Date().setDate(new Date().getDate() - 1))} // disable past dates
        initialFocus
      />
    </Card>
  );
}
