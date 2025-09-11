export type Subject = {
  id: string;
  name: string;
  progress: number;
  syllabus: string;
  color: string;
};

export type Todo = {
  id: string;
  task: string;
  completed: boolean;
  subjectId: string;
};

export type CalendarEvent = {
  id: string;
  date: Date;
  title: string;
  color: string;
};

export type Notification = {
    id: string;
    message: string;
    time: string;
    type: 'event' | 'task';
    read: boolean;
}

export const subjectColors = [
    'bg-teal-500',
    'bg-purple-500',
    'bg-orange-500',
    'bg-blue-500',
    'bg-red-500',
    'bg-pink-500',
    'bg-yellow-500',
];

export const initialSubjects: Subject[] = [];

export const initialTodos: Todo[] = [];

const today = new Date();
export const initialEvents: CalendarEvent[] = [
    { 
        id: 'evt1',
        date: new Date(today.getFullYear(), today.getMonth(), today.getDate() + 5), 
        title: 'Quantum Physics Mid-term', 
        color: 'bg-teal-500'
    },
];

export const initialNotifications: Notification[] = [];

export const weeklySchedule = [
    { day: 'Mon', events: [{ time: '10am', title: 'Quantum Lecture', color: 'bg-teal-500' }, { time: '2pm', title: 'Study: O-Chem', color: 'bg-purple-500'}] },
    { day: 'Tue', events: [{ time: '11am', title: 'ML Office Hours', color: 'bg-orange-500' }] },
    { day: 'Wed', events: [{ time: '9am', title: 'Quantum Lab', color: 'bg-teal-500' }, { time: '4pm', title: 'Read: Metaphysics', color: 'bg-blue-500'}] },
    { day: 'Thu', events: [{ time: '1pm', title: 'O-Chem Review', color: 'bg-purple-500' }] },
    { day: 'Fri', events: [{ time: '10am', title: 'Quantum Lecture', color: 'bg-teal-500' }, { time: '3pm', title: 'ML Project Work', color: 'bg-orange-500' }] },
    { day: 'Sat', events: [] },
    { day: 'Sun', events: [] },
];
