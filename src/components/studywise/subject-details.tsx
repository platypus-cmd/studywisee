'use client';

import { useActionState } from 'react';
import { useFormStatus } from 'react-dom';
import { getStudySchedule } from '@/app/actions';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { type Subject } from '@/lib/data';
import { BrainCircuitIcon } from '@/components/icons';
import { type Dispatch, type SetStateAction, useState, useEffect } from 'react';
import { Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Progress } from '@/components/ui/progress';
import { Slider } from '@/components/ui/slider';

interface SubjectDetailsProps {
  subject: Subject;
  subjects: Subject[];
  setIsGenerating: Dispatch<SetStateAction<boolean>>;
  setGeneratedSchedule: Dispatch<SetStateAction<string | null>>;
  isGenerating: boolean;
  onProgressChange: (subjectId: string, newProgress: number) => void;
  onDetailsChange: (subjectId: string, details: Partial<Pick<Subject, 'syllabus' | 'quizzes' | 'pyqs'>>) => void;
}

function GenerateButton({ isGenerating }: { isGenerating: boolean }) {
  const { pending } = useFormStatus();
  const isLoading = isGenerating || pending;

  return (
    <Button
      type="submit"
      disabled={isLoading}
      className={cn(
        "w-full font-bold text-base bg-accent text-accent-foreground hover:bg-accent/90 transition-all duration-300 transform hover:scale-105",
        "shadow-[0_0_15px_2px_hsl(var(--accent)/0.4)] hover:shadow-[0_0_25px_5px_hsl(var(--accent)/0.5)]"
      )}
    >
      {isLoading ? (
        <Loader2 className="mr-2 h-5 w-5 animate-spin" />
      ) : (
        <BrainCircuitIcon className="mr-2 h-5 w-5" />
      )}
      {isLoading ? 'Generating...' : 'Generate Smart Timetable'}
    </Button>
  );
}

export default function SubjectDetails({ subject, subjects, setIsGenerating, setGeneratedSchedule, isGenerating, onProgressChange, onDetailsChange }: SubjectDetailsProps) {
  const { toast } = useToast();
  const [syllabus, setSyllabus] = useState(subject.syllabus);
  const [quizzes, setQuizzes] = useState(subject.quizzes || '');
  const [pyqs, setPyqs] = useState(subject.pyqs || '');

  useEffect(() => {
    setSyllabus(subject.syllabus);
    setQuizzes(subject.quizzes || '');
    setPyqs(subject.pyqs || '');
  }, [subject]);

  const handleBlur = (field: 'syllabus' | 'quizzes' | 'pyqs') => {
    onDetailsChange(subject.id, {
        syllabus,
        quizzes,
        pyqs,
    });
    toast({
        title: "Saved!",
        description: `Your ${field} has been updated.`,
    });
  };
  
  const initialState = { success: false, data: null, error: null };
  
  const formAction = async (prevState: any, formData: FormData) => {
    setIsGenerating(true);
    const deadlines = formData.get('deadlines') as string;
    const userDescription = formData.get('userDescription') as string;

    const result = await getStudySchedule({
        subjects: subjects.map(s => ({ name: s.name, syllabus: s.syllabus, progress: s.progress })),
        deadlines,
        userDescription
    });

    setIsGenerating(false);

    if (result.success) {
      setGeneratedSchedule(result.data);
    } else {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: result.error,
      });
    }
    return result;
  };
  
  const [state, dispatch] = useActionState(formAction, initialState);

  return (
    <Card className="bg-card/50 border-white/10 h-full flex flex-col">
      <CardHeader>
        <CardTitle className="text-xl">{subject.name}</CardTitle>
        <CardDescription>Syllabus and AI schedule generation</CardDescription>
      </CardHeader>
      <CardContent className="flex-1 flex flex-col gap-6 overflow-y-auto">
        <div>
          <Label className="text-muted-foreground mb-2 block">Progress: {subject.progress}%</Label>
          <div className='flex items-center gap-4'>
            <Slider
              value={[subject.progress]}
              onValueChange={(value) => onProgressChange(subject.id, value[0])}
              max={100}
              step={1}
              className="w-full"
            />
            <Progress value={subject.progress} className="w-[60%]" indicatorClassName={subject.color} />
          </div>
        </div>
        <div>
          <Label htmlFor="syllabus" className="text-muted-foreground mb-2 block">Syllabus</Label>
          <Textarea 
            id="syllabus"
            value={syllabus} 
            onChange={(e) => setSyllabus(e.target.value)}
            onBlur={() => handleBlur('syllabus')}
            className="h-32 bg-white/5 font-code text-xs resize-none" 
          />
        </div>
        <div>
          <Label htmlFor="quizzes" className="text-muted-foreground mb-2 block">Quizzes</Label>
          <Textarea 
            id="quizzes"
            value={quizzes}
            onChange={(e) => setQuizzes(e.target.value)}
            onBlur={() => handleBlur('quizzes')}
            placeholder="Links to quizzes, notes, etc."
            className="h-24 bg-white/5 font-code text-xs resize-none" 
          />
        </div>
        <div>
          <Label htmlFor="pyqs" className="text-muted-foreground mb-2 block">Past Year Questions (PYQs)</Label>
          <Textarea 
            id="pyqs"
            value={pyqs}
            onChange={(e) => setPyqs(e.target.value)}
            onBlur={() => handleBlur('pyqs')}
            placeholder="Links to past papers, important questions, etc."
            className="h-24 bg-white/5 font-code text-xs resize-none" 
          />
        </div>
        <form action={dispatch} className="flex-1 flex flex-col justify-end gap-4 mt-auto">
            <div>
                <Label htmlFor="deadlines" className="mb-2 block">Important Deadlines</Label>
                <Textarea id="deadlines" name="deadlines" placeholder="e.g., Mid-term exam on Oct 25th, Project due Nov 10th." className="bg-input" />
            </div>
            <div>
                <Label htmlFor="userDescription" className="mb-2 block">About You (Optional)</Label>
                <Textarea id="userDescription" name="userDescription" placeholder="e.g., I study best in the mornings, prefer shorter study sessions." className="bg-input" />
            </div>
          <div className="mt-4">
            <GenerateButton isGenerating={isGenerating} />
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
