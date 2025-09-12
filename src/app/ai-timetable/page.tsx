
'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { ArrowLeft, BrainCircuit, Calendar as CalendarIcon, Loader2, Sparkles, Trash2, PlusCircle } from 'lucide-react';
import Link from 'next/link';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Calendar } from '@/components/ui/calendar';
import { format } from 'date-fns';
import { cn } from '@/lib/utils';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { generateTimetable, type GenerateTimetableOutput } from '@/ai/flows/time-table-flow';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';

interface Subject {
    id: string;
    name: string;
    syllabus: string;
}

type TimetableEntry = GenerateTimetableOutput['timetable'][0];

export default function AiTimetablePage() {
  const [subjects, setSubjects] = useState<Subject[]>([]);
  const [newSubjectName, setNewSubjectName] = useState('');
  const [newSubjectSyllabus, setNewSubjectSyllabus] = useState('');
  
  const [deadline, setDeadline] = useState<Date | undefined>();
  const [timetable, setTimetable] = useState<GenerateTimetableOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleAddSubject = () => {
    if (newSubjectName.trim() && newSubjectSyllabus.trim()) {
      const newSubject: Subject = {
        id: `temp-subj-${Date.now()}`,
        name: newSubjectName.trim(),
        syllabus: newSubjectSyllabus.trim(),
      };
      setSubjects(prev => [...prev, newSubject]);
      setNewSubjectName('');
      setNewSubjectSyllabus('');
    }
  };

  const handleUpdateSubject = (id: string, field: 'name' | 'syllabus', value: string) => {
    setSubjects(prev => prev.map(s => s.id === id ? { ...s, [field]: value } : s));
  };

  const handleDeleteSubject = (id: string) => {
    setSubjects(prev => prev.filter(s => s.id !== id));
  };

  const handleGenerate = async () => {
    if (!deadline || subjects.length === 0) {
      setError('Please add at least one subject and select a deadline.');
      return;
    }
    setIsLoading(true);
    setError(null);
    setTimetable(null);

    try {
      const input = {
        subjects: subjects.map(s => ({ name: s.name, syllabus: s.syllabus })),
        deadline: deadline.toISOString(),
        currentDate: new Date().toISOString(),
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
  
  const handleTimetableChange = (index: number, field: keyof Omit<TimetableEntry, 'day' | 'date'>, value: string) => {
    if (!timetable) return;
    const newTimetable = [...timetable.timetable];
    const updatedEntry = { ...newTimetable[index], [field]: value };
    newTimetable[index] = updatedEntry;
    setTimetable({ timetable: newTimetable });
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
                                <p className="text-muted-foreground text-sm">Add subjects, their syllabus, set a deadline, and let AI generate a personalized timetable.</p>
                            </div>
                        </div>

                        <Card className="w-full bg-card/50 border-white/10">
                            <CardHeader>
                                <CardTitle>Manage Subjects</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                {subjects.map((subject) => (
                                    <div key={subject.id} className="flex flex-col md:flex-row items-start gap-2 p-3 rounded-md bg-input/50 border border-white/10">
                                        <div className="flex-1 w-full">
                                            <Label htmlFor={`name-${subject.id}`} className="sr-only">Subject Name</Label>
                                            <Input
                                                id={`name-${subject.id}`}
                                                value={subject.name}
                                                onChange={(e) => handleUpdateSubject(subject.id, 'name', e.target.value)}
                                                placeholder="Subject Name"
                                                className="bg-transparent border-0"
                                            />
                                        </div>
                                        <div className="flex-1 w-full">
                                             <Label htmlFor={`syllabus-${subject.id}`} className="sr-only">Syllabus</Label>
                                             <Textarea
                                                id={`syllabus-${subject.id}`}
                                                value={subject.syllabus}
                                                onChange={(e) => handleUpdateSubject(subject.id, 'syllabus', e.target.value)}
                                                placeholder="Syllabus"
                                                className="bg-transparent border-0 h-10"
                                             />
                                        </div>
                                        <Button variant="ghost" size="icon" className="text-red-500" onClick={() => handleDeleteSubject(subject.id)}>
                                            <Trash2 className="h-4 w-4" />
                                        </Button>
                                    </div>
                                ))}
                                <div className="flex flex-col md:flex-row items-start gap-2 p-3 rounded-md border border-dashed border-white/20">
                                     <div className="flex-1 w-full">
                                        <Label htmlFor="new-subject-name" className="sr-only">New Subject Name</Label>
                                        <Input
                                            id="new-subject-name"
                                            value={newSubjectName}
                                            onChange={(e) => setNewSubjectName(e.target.value)}
                                            placeholder="Add subjects"
                                            className="bg-input"
                                        />
                                    </div>
                                    <div className="flex-1 w-full">
                                        <Label htmlFor="new-subject-syllabus" className="sr-only">New Subject Syllabus</Label>
                                        <Textarea
                                            id="new-subject-syllabus"
                                            value={newSubjectSyllabus}
                                            onChange={(e) => setNewSubjectSyllabus(e.target.value)}
                                            placeholder="Syllabus"
                                            className="bg-input"
                                        />
                                    </div>
                                    <Button onClick={handleAddSubject}>
                                        <PlusCircle className="mr-2 h-4 w-4" /> Add
                                    </Button>
                                </div>
                            </CardContent>
                        </Card>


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
                            <div className="border border-white/10 rounded-lg overflow-x-auto">
                                <Table>
                                    <TableHeader>
                                        <TableRow>
                                            <TableHead className="w-[120px]">Date</TableHead>
                                            <TableHead>Subject</TableHead>
                                            <TableHead>Topic</TableHead>
                                            <TableHead className="w-[100px]">Hours</TableHead>
                                            <TableHead>Notes</TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {timetable.timetable.map((entry, index) => (
                                            <TableRow key={index}>
                                                <TableCell className="font-medium whitespace-nowrap">{format(new Date(entry.date), 'EEE, MMM d')}</TableCell>
                                                <TableCell>
                                                  <Input 
                                                    value={entry.subject} 
                                                    onChange={(e) => handleTimetableChange(index, 'subject', e.target.value)}
                                                    className="bg-transparent border-0"
                                                  />
                                                </TableCell>
                                                <TableCell>
                                                  <Input 
                                                    value={entry.topic} 
                                                    onChange={(e) => handleTimetableChange(index, 'topic', e.target.value)}
                                                    className="bg-transparent border-0"
                                                  />
                                                </TableCell>
                                                <TableCell>
                                                  <Input 
                                                    value={entry.hours || ''} 
                                                    onChange={(e) => handleTimetableChange(index, 'hours', e.target.value)}
                                                    className="bg-transparent border-0"
                                                    placeholder="e.g. 2"
                                                  />
                                                </TableCell>
                                                <TableCell>
                                                  <Input 
                                                    value={entry.notes || ''} 
                                                    onChange={(e) => handleTimetableChange(index, 'notes', e.target.value)}
                                                    className="bg-transparent border-0"
                                                  />
                                                </TableCell>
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
