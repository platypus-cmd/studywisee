'use client';

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { useToast } from '@/hooks/use-toast';
import { Copy, Check } from 'lucide-react';
import { useState } from 'react';

interface GenerateScheduleDialogProps {
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
  schedule: string | null;
}

export function GenerateScheduleDialog({ isOpen, setIsOpen, schedule }: GenerateScheduleDialogProps) {
  const { toast } = useToast();
  const [hasCopied, setHasCopied] = useState(false);

  const handleCopy = () => {
    if (schedule) {
      navigator.clipboard.writeText(schedule);
      setHasCopied(true);
      toast({
        title: "Copied to clipboard!",
        description: "Your new study schedule is ready to be pasted.",
      });
      setTimeout(() => setHasCopied(false), 2000);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogContent className="sm:max-w-2xl bg-card/80 backdrop-blur-2xl border-white/10">
        <DialogHeader>
          <DialogTitle className="text-2xl text-primary">Your Optimized Study Schedule</DialogTitle>
          <DialogDescription>
            Here is a smart timetable generated just for you. You can copy it to your clipboard.
          </DialogDescription>
        </DialogHeader>
        <ScrollArea className="h-96 w-full rounded-md border border-white/10 p-4 bg-background">
          <pre className="text-sm whitespace-pre-wrap font-code">{schedule}</pre>
        </ScrollArea>
        <DialogFooter>
          <Button variant="outline" onClick={() => setIsOpen(false)}>
            Close
          </Button>
          <Button onClick={handleCopy}>
            {hasCopied ? <Check className="mr-2 h-4 w-4" /> : <Copy className="mr-2 h-4 w-4" />}
            {hasCopied ? 'Copied!' : 'Copy'}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
