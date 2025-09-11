'use client';

import { useState, useEffect, use } from 'react';
import { notFound, useRouter, useParams } from 'next/navigation';
import Link from 'next/link';
import { type Subject, type Notification } from '@/lib/data';
import SubjectsSidebar from '@/components/studywise/subjects-sidebar';
import SubjectDetails from '@/components/studywise/subject-details';
import StudywiseHeader from '@/components/studywise/studywise-header';
import { GenerateScheduleDialog } from '@/components/studywise/generate-schedule-dialog';
import { ArchitecturalBackground } from '@/components/studywise/architectural-background';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { Menu, Home } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { AddSubjectDialog } from '@/components/studywise/add-subject-dialog';
import { useAppContext } from '@/context/app-context';

export default function SubjectPage() {
  const params = use(useParams<{ id: string }>());
  const { 
    subjects, 
    addSubject, 
    deleteSubject,
    updateSubjectProgress,
    updateSubjectDetails
  } = useAppContext();

  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedSchedule, setGeneratedSchedule] = useState<string | null>(null);
  const [userName, setUserName] = useState('');
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [isAddSubjectDialogOpen, setIsAddSubjectDialogOpen] = useState(false);
  const router = useRouter();

  const [selectedSubject, setSelectedSubject] = useState<Subject | undefined>(undefined);

  useEffect(() => {
    const subject = subjects.find(s => s.id === params.id);
    if(subjects.length > 0 && !subject) {
      // If subjects are loaded but this one doesn't exist, go to dashboard
      router.push('/');
    }
    setSelectedSubject(subject);
  }, [params.id, subjects, router]);
  
  const handleDeleteSubject = (subjectId: string) => {
    deleteSubject(subjectId);
    if (params.id === subjectId) {
      router.push('/');
    }
  };

  if (!selectedSubject) {
    // You can show a loading state here
    return (
        <div className="flex items-center justify-center min-h-screen">
            <p>Loading subject...</p>
        </div>
    );
  }

  return (
    <div className="min-h-screen w-full bg-background flex flex-col items-center justify-center p-4 relative overflow-hidden">
      <ArchitecturalBackground />
      <div className="w-full max-w-screen-2xl h-full md:h-[90vh] md:min-h-[700px] z-10 bg-card/50 backdrop-blur-2xl border border-white/10 rounded-xl shadow-2xl shadow-primary/10 flex flex-col">
        {/* Browser Chrome */}
        <div className="flex-shrink-0 px-4 py-3 border-b border-white/10 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon">
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="p-0 w-72 bg-card/80 backdrop-blur-2xl border-r-0 h-[calc(90vh-1px)] top-[calc(5vh+1px)] rounded-l-xl">
                <SubjectsSidebar
                  subjects={subjects}
                  onAddSubjectClick={() => setIsAddSubjectDialogOpen(true)}
                  onDeleteSubject={handleDeleteSubject}
                />
              </SheetContent>
            </Sheet>
          </div>
          <div className="flex-1 flex items-center justify-center gap-2">
            <span className="text-lg font-medium text-foreground">Welcome!</span>
            <Input
              type="text"
              placeholder="Enter your name"
              value={userName}
              onChange={(e) => setUserName(e.target.value)}
              className="w-48 bg-input border-0 focus:ring-2 focus:ring-primary"
            />
          </div>
          <div className="flex items-center gap-2">
            <Link href="/" passHref>
              <Button variant="outline" size="sm">
                <Home className="mr-2 h-4 w-4" />
                Dashboard
              </Button>
            </Link>
          </div>
        </div>

        {/* App Content */}
        <div className="flex flex-1 overflow-hidden">
          <div className="flex-1 flex flex-col overflow-hidden">
            <StudywiseHeader notifications={notifications} setNotifications={setNotifications} />
            <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8">
              <SubjectDetails
                subject={selectedSubject}
                subjects={subjects}
                setIsGenerating={setIsGenerating}
                setGeneratedSchedule={setGeneratedSchedule}
                isGenerating={isGenerating}
                onProgressChange={updateSubjectProgress}
                onDetailsChange={updateSubjectDetails}
              />
            </main>
          </div>
        </div>
      </div>
      <GenerateScheduleDialog
        isOpen={!!generatedSchedule}
        setIsOpen={(isOpen) => !isOpen && setGeneratedSchedule(null)}
        schedule={generatedSchedule}
      />
      <AddSubjectDialog
        isOpen={isAddSubjectDialogOpen}
        setIsOpen={setIsAddSubjectDialogOpen}
        onAddSubject={(subject) => addSubject(subject)}
      />
    </div>
  );
}
