'use client';

import { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { useAppContext } from '@/context/app-context';
import { type Subject } from '@/lib/data';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowLeft, BookOpen, FileText, HelpCircle, ListTodo, PlusCircle } from 'lucide-react';
import { BrainCircuitIcon } from '@/components/icons';
import Link from 'next/link';
import TodoList from '@/components/studywise/todo-list';
import { AddTodoDialog } from '@/components/studywise/add-todo-dialog';
import { Progress } from '@/components/ui/progress';

export default function SubjectPage() {
  const { subjects, updateSubject, todos, addTodo, toggleTodo, deleteTodo } = useAppContext();
  const router = useRouter();
  const params = useParams();
  const id = params.id as string;

  const [subject, setSubject] = useState<Subject | undefined>(undefined);
  const [name, setName] = useState('');
  const [syllabus, setSyllabus] = useState('');
  const [quizzes, setQuizzes] = useState('');
  const [pyqs, setPyqs] = useState('');
  const [isAddTodoDialogOpen, setIsAddTodoDialogOpen] = useState(false);

  useEffect(() => {
    const foundSubject = subjects.find(s => s.id === id);
    if (foundSubject) {
      setSubject(foundSubject);
      setName(foundSubject.name);
      setSyllabus(foundSubject.syllabus || '');
      setQuizzes(foundSubject.quizzes || '');
      setPyqs(foundSubject.pyqs || '');
    } else if (subjects.length > 0) {
      // notFound();
    }
  }, [id, subjects]);


  const handleUpdate = (field: 'name' | 'syllabus' | 'quizzes' | 'pyqs', value: string) => {
    if (subject) {
      updateSubject(subject.id, { [field]: value });
    }
  };

  const subjectTodos = todos.filter(todo => todo.subjectId === id);
  const completedTodos = subjectTodos.filter(todo => todo.completed).length;
  const totalTodos = subjectTodos.length;
  const completionPercentage = totalTodos > 0 ? (completedTodos / totalTodos) * 100 : 0;


  if (!subject) {
    return (
      <div className="flex h-screen w-full items-center justify-center bg-background">
        <div className="flex flex-col items-center gap-4">
          <BrainCircuitIcon className="h-12 w-12 animate-pulse text-primary" />
          <p className="text-muted-foreground">Loading subject...</p>
        </div>
      </div>
    );
  }

  return (
    <>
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
                  <Card className="bg-transparent border-none shadow-none">
                  <CardHeader>
                      <div className="flex items-start gap-4">
                          <div className={`mt-4 w-4 h-4 rounded-full ${subject.color}`} />
                          <div className="w-full">
                              <Input 
                                  value={name}
                                  onChange={(e) => setName(e.target.value)}
                                  onBlur={() => handleUpdate('name', name)}
                                  placeholder="Subject Name"
                                  className="text-2xl md:text-4xl font-bold text-primary bg-transparent border-none focus:ring-0 focus:border-b-2 focus:border-primary p-0 h-auto"
                              />
                              <CardDescription className="text-md md:text-lg mt-2">Manage your study materials for this subject.</CardDescription>
                          </div>
                      </div>
                  </CardHeader>
                  <CardContent className="mt-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                          <div className="space-y-8">
                              <div className="space-y-2">
                                  <h3 className="text-xl md:text-2xl font-semibold flex items-center gap-3"><BookOpen className="text-accent" /> Syllabus</h3>
                                  <Textarea
                                      value={syllabus}
                                      onChange={(e) => setSyllabus(e.target.value)}
                                      onBlur={() => handleUpdate('syllabus', syllabus)}
                                      placeholder="Enter the subject syllabus here..."
                                      className="w-full h-40 bg-input text-base"
                                  />
                              </div>
                              <div className="space-y-2">
                                  <h3 className="text-xl md:text-2xl font-semibold flex items-center gap-3"><HelpCircle className="text-accent" /> Quizzes</h3>
                                  <Textarea
                                      value={quizzes}
                                      onChange={(e) => setQuizzes(e.target.value)}
                                      onBlur={() => handleUpdate('quizzes', quizzes)}
                                      placeholder="Add links to quizzes, notes about upcoming quizzes, etc."
                                      className="w-full h-32 bg-input text-base"
                                  />
                              </div>
                              <div className="space-y-2">
                                  <h3 className="text-xl md:text-2xl font-semibold flex items-center gap-3"><FileText className="text-accent" /> Past Year Questions (PYQs)</h3>
                                  <Textarea
                                      value={pyqs}
                                      onChange={(e) => setPyqs(e.target.value)}
                                      onBlur={() => handleUpdate('pyqs', pyqs)}
                                      placeholder="Add links to PYQs, important topics from past exams, etc."
                                      className="w-full h-32 bg-input text-base"
                                  />
                              </div>
                          </div>
                           <div className="space-y-8">
                              <Card className="bg-transparent border-none shadow-none">
                                <CardHeader className="flex flex-row items-center justify-between p-0 mb-4">
                                  <CardTitle className="flex items-center gap-3 text-2xl font-bold">
                                    <ListTodo className="text-primary" />
                                    To Do list
                                  </CardTitle>
                                  <Button variant="ghost" size="icon" onClick={() => setIsAddTodoDialogOpen(true)} className="text-muted-foreground hover:text-primary">
                                    <PlusCircle className="h-6 w-6" />
                                  </Button>
                                </CardHeader>
                                <CardContent className="p-0 space-y-4">
                                  <div className="space-y-2">
                                      <div className="flex justify-between items-center text-sm text-muted-foreground">
                                          <span>Progress</span>
                                          <span>{Math.round(completionPercentage)}%</span>
                                      </div>
                                      <Progress value={completionPercentage} className="h-2" indicatorClassName="bg-primary" />
                                  </div>
                                  <TodoList todos={subjectTodos} onTodoToggle={toggleTodo} onDeleteTodo={deleteTodo} />
                                </CardContent>
                              </Card>
                          </div>
                      </div>
                  </CardContent>
                  </Card>
              </main>
          </div>
      </div>
      <AddTodoDialog
        isOpen={isAddTodoDialogOpen}
        setIsOpen={setIsAddTodoDialogOpen}
        onAddTodo={addTodo}
        subjectId={id}
      />
    </>
  );
}
