'use client';

import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export default function AiTimetablePage() {

  return (
    <div className="min-h-screen w-full bg-background flex flex-col items-center justify-center p-4 relative overflow-hidden">
        <div className="w-full max-w-screen-2xl h-full md:h-[90vh] md:min-h-[700px] z-10 bg-card/50 backdrop-blur-2xl border border-white/10 rounded-xl shadow-2xl shadow-primary/10 flex flex-col">
            <div className="flex-shrink-0 px-4 py-3 border-b border-white/10 flex items-center justify-start">
                <Button variant="ghost" size="icon" asChild>
                    <Link href="/">
                        <ArrowLeft className="h-5 w-5" />
                    </Link>
                </Button>
                <h1 className="text-xl font-bold ml-4">Dashboard</h1>
            </div>
            <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8">
                <div className="flex flex-col items-center justify-center h-full">
                    <h1 className="text-4xl font-bold text-primary">AI Time Table</h1>
                    <p className="text-muted-foreground mt-2">Coming soon...</p>
                </div>
            </main>
        </div>
    </div>
  );
}
