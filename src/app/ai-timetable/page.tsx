'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { ArrowLeft, BrainCircuit, Calendar as CalendarIcon, Loader2, Sparkles } from 'lucide-react';
import Link from 'next/link';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Calendar } from '@/components/ui/calendar';
import { format } from 'date-fns';
import { cn } from '@/lib/utils';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { useAppContext } from '@/context/app-context';
import { generateTimetable, type GenerateTimetableOutput } from '@/ai/flows/time-table-flow';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

export default function AiTimetablePage() {
  const { subjects } = useAppContext();
  const [deadline, setDeadline] = useState<Date | undefined>();
  const [timetable, setTimetable] = useState<GenerateTimetableOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async () => {
    if (!deadline || subjects.length === 0) {
      setError('Please select at least one subject and a deadline.');
      return;
    }
    setIsLoading(true);
    setError(null);
    setTimetable(null);

    try {
      const input = {
        subjects: subjects.map(s => ({ name: s.name, syllabus: s.syllabus })),
        deadline: deadline.toISOString(),
      };
      const result = await generateTimetable(input);
      setTimetable(result);
    } catch (e) {
      console.error(e);
      setError('Failed to generate timetable. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen w-full bg-background flex flex-col items-center justify-center p-4 relative overflow-hidden">
        <div className="w-full max-w-screen-2xl h-full md:h-[90vh] md:min-h-[700px] z-10 bg-card/50 backdrop-blur-2xl border border-white/10 rounded-xl shadow-2xl shadow-primary/10 flex flex-col">
            <div className="flex-shrink-0 px-4 py-3 border-b border-white/10 flex items-center justify-start">
                <Button variant="ghost" size="icon" asChild>
                    <Link href="/">
                        <ArrowLeft className="h-5 w-5" />
                    </Link>
                </Button>
                <h1 className="text-xl font-bold ml-4">AI Timetable Generator</h1>
            </div>
            <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8">
                <div className="max-w-4xl mx-auto">
                    <div className="flex flex-col items-center justify-center gap-6">
                        <div className="flex items-center gap-4 p-4 rounded-lg bg-primary/10 border border-primary/20 w-full">
                            <BrainCircuit className="h-8 w-8 text-primary" />
                            <div>
                                <h2 className="text-lg font-bold">Create Your Study Plan</h2>
                                <p className="text-muted-foreground text-sm">Select a deadline and let AI generate a personalized timetable for your subjects.</p>
                            </div>
                        </div>

                        {subjects.length === 0 ? (
                           <Alert variant="destructive">
                            <Sparkles className="h-4 w-4" />
                            <AlertTitle>No Subjects Found</AlertTitle>
                            <AlertDescription>
                                Please <Link href="/" className="font-bold underline">add at least one subject</Link> to generate a timetable.
                            </AlertDescription>
                           </Alert>
                        ) : (
                          <div className="w-full flex flex-col md:flex-row items-center justify-center gap-4">
                              <Popover>
                                <PopoverTrigger asChild>
                                  <Button
                                    variant={"outline"}
                                    className={cn(
                                      "w-full md:w-[280px] justify-start text-left font-normal",
                                      !deadline && "text-muted-foreground"
                                    )}
                                  >
                                    <CalendarIcon className="mr-2 h-4 w-4" />
                                    {deadline ? format(deadline, "PPP") : <span>Pick a deadline</span>}
                                  </Button>
                                </PopoverTrigger>
                                <PopoverContent className="w-auto p-0">
                                  <Calendar
                                    mode="single"
                                    selected={deadline}
                                    onSelect={setDeadline}
                                    disabled={(date) => date < new Date(new Date().setDate(new Date().getDate() - 1))}
                                    initialFocus
                                  />
                                </PopoverContent>
                              </Popover>

                              <Button onClick={handleGenerate} disabled={isLoading || !deadline || subjects.length === 0} className="w-full md:w-auto">
                                {isLoading ? (
                                  <>
                                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                    Generating...
                                  </>
                                ) : (
                                  <>
                                    <Sparkles className="mr-2 h-4 w-4" />
                                    Generate Timetable
                                  </>
                                )}
                              </Button>
                          </div>
                        )}


                        {error && (
                            <Alert variant="destructive">
                                <AlertTitle>Error</AlertTitle>
                                <AlertDescription>{error}</AlertDescription>
                            </Alert>
                        )}
                    </div>

                    {timetable && timetable.timetable.length > 0 && (
                        <div className="mt-10">
                            <h2 className="text-2xl font-bold text-center mb-6">Your Personalized Timetable</h2>
                            <div className="border border-white/10 rounded-lg overflow-hidden">
                                <Table>
                                    <TableHeader>
                                        <TableRow>
                                            <TableHead className="w-[120px]">Date</TableHead>
                                            <TableHead>Subject</TableHead>
                                            <TableHead>Topic</TableHead>
                                            <TableHead>Notes</TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {timetable.timetable.map((entry, index) => (
                                            <TableRow key={index}>
                                                <TableCell className="font-medium">{format(new Date(entry.date), 'EEE, MMM d')}</TableCell>
                                                <TableCell>{entry.subject}</TableCell>
                                                <TableCell>{entry.topic}</TableCell>
                                                <TableCell>{entry.notes}</TableCell>
                                            </TableRow>
                                        ))}
                                    </TableBody>
                                </Table>
                            </div>
                        </div>
                    )}
                </div>
            </main>
        </div>
    </div>
  );
}
