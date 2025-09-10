'use client';

import { Calendar } from '@/components/ui/calendar';
import { Card } from '@/components/ui/card';
import { useState } from 'react';

export default function WeeklyCalendar() {
  const [date, setDate] = useState<Date | undefined>(new Date());
  return (
    <Card className="bg-card/50 border-white/10 p-4 flex justify-center">
      <Calendar
        mode="single"
        selected={date}
        onSelect={setDate}
        className="rounded-md"
      />
    </Card>
  );
}
