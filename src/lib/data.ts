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


export const initialSubjects: Subject[] = [
  {
    id: '1',
    name: 'Quantum Physics',
    progress: 45,
    syllabus: 'Wave-particle duality, Quantum states and superposition, Schrödinger equation, Quantum tunneling, Heisenberg Uncertainty Principle, Quantum entanglement.',
    color: 'bg-teal-500'
  },
  {
    id: '2',
    name: 'Organic Chemistry',
    progress: 75,
    syllabus: 'Nomenclature, Alkanes, Alkenes, Alkynes, Aromatic compounds, Stereochemistry, Spectroscopy (NMR, IR, Mass Spec), Reaction mechanisms.',
    color: 'bg-purple-500'
  },
  {
    id: '3',
    name: 'Machine Learning',
    progress: 20,
    syllabus: 'Linear Regression, Logistic Regression, Decision Trees & Random Forests, Support Vector Machines, Neural Networks & Deep Learning, Clustering.',
    color: 'bg-orange-500'
  },
  {
    id: '4',
    name: 'Metaphysics',
    progress: 90,
    syllabus: 'Ontology, Identity and Change, Space and Time, Causality and Necessity, Mind and Matter, Free Will.',
    color: 'bg-blue-500'
  },
];

export const initialTodos: Todo[] = [];

const today = new Date();
export const initialEvents: CalendarEvent[] = [
    { 
        id: 'evt1',
        date: new Date(today.getFullYear(), today.getMonth(), today.getDate() + 5), 
        title: 'Quantum Physics Mid-term', 
        color: 'bg-teal-500'
    },
    { 
        id: 'evt2',
        date: new Date(today.getFullYear(), today.getMonth(), today.getDate() + 12), 
        title: 'O-Chem Project Due', 
        color: 'bg-purple-500'
    },
];

export const initialNotifications: Notification[] = [
    { id: 'not1', message: 'Quantum Physics Mid-term is in 5 days.', time: '1h ago', type: 'event', read: false },
    { id: 'not2', message: 'O-Chem Project is due soon.', time: '3h ago', type: 'event', read: false },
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
