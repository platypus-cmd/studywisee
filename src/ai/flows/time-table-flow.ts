'use server';
/**
 * @fileOverview An AI flow to generate a study timetable.
 *
 * - generateTimetable - A function that creates a study schedule based on subjects, syllabus, and a deadline.
 * - GenerateTimetableInput - The input type for the generateTimetable function.
 * - GenerateTimetableOutput - The return type for the generateTimetable function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SubjectSchema = z.object({
  name: z.string().describe('The name of the subject.'),
  syllabus: z.string().describe('The syllabus or topics for the subject.'),
  deadline: z.string().describe('The deadline for this subject, in ISO 8601 format.'),
});

const GenerateTimetableInputSchema = z.object({
  subjects: z.array(SubjectSchema).describe('A list of subjects to include in the timetable.'),
  currentDate: z.string().describe("Today's date in ISO 8601 format, to be used as the start date for the plan."),
});
export type GenerateTimetableInput = z.infer<typeof GenerateTimetableInputSchema>;

const TimetableEntrySchema = z.object({
  day: z.number().describe('The day number of the study plan (e.g., 1, 2, 3).'),
  date: z.string().describe('The specific date for this study entry (e.g., "YYYY-MM-DD").'),
  subject: z.string().describe('The subject to study on this day.'),
  topic: z.string().describe('The specific topic or task to focus on.'),
  hours: z.string().optional().describe('The suggested hours of study for this entry.'),
});

const GenerateTimetableOutputSchema = z.object({
  timetable: z.array(TimetableEntrySchema).describe('The structured study schedule.'),
});
export type GenerateTimetableOutput = z.infer<typeof GenerateTimetableOutputSchema>;


export async function generateTimetable(input: GenerateTimetableInput): Promise<GenerateTimetableOutput> {
  return generateTimetableFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateTimetablePrompt',
  input: {schema: GenerateTimetableInputSchema},
  output: {schema: GenerateTimetableOutputSchema},
  prompt: `You are an expert academic advisor. Your task is to create a detailed, day-by-day study timetable for a student.

You will be given a list of subjects, their corresponding syllabi, and a specific deadline for each subject.
Your goal is to distribute the topics for each subject evenly over the available days, leading up to that subject's deadline.
Ensure all topics from the syllabus of each subject are covered within its deadline. You can break down larger syllabus topics into smaller, manageable daily tasks.

The overall study plan should be consolidated into a single timetable. If multiple subjects are scheduled for the same day, create separate entries for them.

Start the plan from the provided current date.
Current Date: {{currentDate}}

Here are the subjects, their syllabi, and their deadlines:
{{#each subjects}}
- Subject: {{name}}
  Syllabus: {{{syllabus}}}
  Deadline: {{deadline}}
{{/each}}

Create a timetable that is realistic and helps the student make steady progress. Generate a plan for each day required to cover all subjects by their respective deadlines.
Structure your output as an array of timetable entries, where each entry represents a study session for a specific day and topic.
`,
});

const generateTimetableFlow = ai.defineFlow(
  {
    name: 'generateTimetableFlow',
    inputSchema: GenerateTimetableInputSchema,
    outputSchema: GenerateTimetableOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    if (output?.timetable) {
      // Sort the timetable by date
      output.timetable.sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
    }
    return output!;
  }
);
