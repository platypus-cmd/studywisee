
import { BookOpenCheck } from 'lucide-react';

export default function AppHeader() {
  return (
    <div className="flex items-center gap-3 p-4 border-b border-white/10 bg-card/20">
      <BookOpenCheck className="w-7 h-7 text-primary" />
      <h1 className="text-xl font-bold text-foreground">StudyWise</h1>
    </div>
  );
}
