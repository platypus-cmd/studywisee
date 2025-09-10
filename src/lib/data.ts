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

export const initialNotifications: Notification[] = [
    { id: 'not1', message: 'Quantum Physics Mid-term is in 5 days.', time: '1h ago', type: 'event', read: false },
    { id: 'not3', message: 'Review notes for Metaphysics.', time: '1d ago', type: 'task', read: true },
]

export const weeklySchedule = [
    { day: 'Mon', events: [{ time: '10am', title: 'Quantum Lecture', color: 'bg-teal-500' }, { time: '2pm', title: 'Study: O-Chem', color: 'bg-purple-500'}] },
    { day: 'Tue', events: [{ time: '11am', title: 'ML Office Hours', color: 'bg-orange-500' }] },
    { day: 'Wed', events: [{ time: '9am', title: 'Quantum Lab', color: 'bg-teal-500' }, { time: '4pm', title: 'Read: Metaphysics', color: 'bg-blue-500'}] },
    { day: 'Thu', events: [{ time: '1pm', title: 'O-Chem Review', color: 'bg-purple-500' }] },
    { day: 'Fri', events: [{ time: '10am', title: 'Quantum Lecture', color: 'bg-teal-500' }, { time: '3pm', title: 'ML Project Work', color: 'bg-orange-500' }] },
    { day: 'Sat', events: [] },
    { day: 'Sun', events: [] },
];
