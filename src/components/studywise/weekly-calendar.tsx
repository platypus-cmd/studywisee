import { weeklySchedule } from '@/lib/data';
import { Card } from '@/components/ui/card';

export default function WeeklyCalendar() {
  return (
    <Card className="bg-card/50 border-white/10 p-4">
      <div className="grid grid-cols-7 gap-px text-center text-sm text-muted-foreground">
        {weeklySchedule.map(day => (
          <div key={day.day} className="font-semibold">{day.day}</div>
        ))}
        {weeklySchedule.map(day => (
          <div key={day.day} className="relative h-48 bg-white/5 rounded-md mt-2 p-1">
            <div className="space-y-1">
              {day.events.map(event => (
                <div
                  key={event.time}
                  className={`p-1.5 rounded-md text-white text-xs ${event.color} bg-opacity-70 backdrop-blur-sm border border-white/20`}
                >
                  <p className="font-semibold truncate">{event.title}</p>
                  <p className="opacity-80">{event.time}</p>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}
