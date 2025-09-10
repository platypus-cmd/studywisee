'use client';

import { Calendar } from '@/components/ui/calendar';
import { Card } from '@/components/ui/card';
import { useState, useEffect } from 'react';

export default function WeeklyCalendar() {
  const [date, setDate] = useState<Date | undefined>();
  
  useEffect(() => {
    setDate(new Date());
  }, []);

  return (
    <Card className="bg-card/50 border-white/10 p-4 flex justify-center">
      <Calendar
        mode="single"
        selected={date}
        onSelect={setDate}
        className="rounded-md"
        disabled={(date) => date < new Date("1900-01-01")}
        initialFocus
      />
    </Card>
  );
}
