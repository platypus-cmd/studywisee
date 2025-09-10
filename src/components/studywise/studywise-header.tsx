import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Bell, BookOpenCheck } from 'lucide-react';

export default function StudywiseHeader() {
  return (
    <header className="flex-shrink-0 flex items-center justify-between p-4 border-b border-white/10 bg-card/20">
      <div className="flex items-center gap-3">
        <BookOpenCheck className="w-7 h-7 text-primary" />
        <h1 className="text-xl font-bold text-foreground">StudyWise</h1>
      </div>
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-foreground hover:bg-white/10 rounded-full">
            <Bell className="h-5 w-5" />
        </Button>
        <Avatar className="h-9 w-9">
            <AvatarImage src="https://i.pravatar.cc/150?u=a042581f4e29026704d" alt="User avatar" />
            <AvatarFallback>U</AvatarFallback>
        </Avatar>
      </div>
    </header>
  );
}
