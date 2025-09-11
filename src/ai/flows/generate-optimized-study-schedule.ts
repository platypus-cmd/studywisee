'use server';

/**
 * @fileOverview A flow to generate an optimized study schedule using AI.
 *
 * - generateOptimizedStudySchedule - A function that generates an optimized study schedule.
 * - GenerateOptimizedStudyScheduleInput - The input type for the generateOptimizedStudySchedule function.
 * - GenerateOptimizedStudyScheduleOutput - The return type for the generateOptimizedStudySchedule function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateOptimizedStudyScheduleInputSchema = z.object({
  subjects: z
    .array(
      z.object({
        name: z.string(),
        syllabus: z.string(),
      })
    )
    .describe('An array of subjects with their names and syllabi.'),
  deadlines: z.string().describe('A description of all important deadlines'),
  userDescription: z.string().optional().describe('Any information about the user'),
});
export type GenerateOptimizedStudyScheduleInput = z.infer<typeof GenerateOptimizedStudyScheduleInputSchema>;

const GenerateOptimizedStudyScheduleOutputSchema = z.object({
  schedule: z.string().describe('The optimized study schedule.'),
});
export type GenerateOptimizedStudyScheduleOutput = z.infer<typeof GenerateOptimizedStudyScheduleOutputSchema>;

export async function generateOptimizedStudySchedule(
  input: GenerateOptimizedStudyScheduleInput
): Promise<GenerateOptimizedStudyScheduleOutput> {
  return generateOptimizedStudyScheduleFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateOptimizedStudySchedulePrompt',
  input: {schema: GenerateOptimizedStudyScheduleInputSchema},
  output: {schema: GenerateOptimizedStudyScheduleOutputSchema},
  prompt: `You are an AI assistant designed to generate optimized study schedules for students.

  Consider the user's list of subjects, their corresponding syllabi, and important deadlines to create a study schedule that maximizes learning outcomes.
  The study schedule should be realistic and take into account the time required for each topic.

  Subjects and Syllabi:
  {{#each subjects}}
  - Subject: {{name}}
    Syllabus: {{syllabus}}
  {{/each}}

  Deadlines: {{deadlines}}

  {{#if userDescription}}
  User Description: {{userDescription}}
  {{/if}}

  Generate an optimized study schedule based on all these factors:
  `,
});

const generateOptimizedStudyScheduleFlow = ai.defineFlow(
  {
    name: 'generateOptimizedStudyScheduleFlow',
    inputSchema: GenerateOptimizedStudyScheduleInputSchema,
    outputSchema: GenerateOptimizedStudyScheduleOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
