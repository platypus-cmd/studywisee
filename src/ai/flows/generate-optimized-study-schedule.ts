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
        name: z.string().describe('The name of the subject.'),
        syllabus: z.string().describe('The syllabus for the subject, including topics and deadlines.'),
        progress: z.number().describe('The progress made in the subject (0-100).'),
      })
    )
    .describe('A list of subjects to study.'),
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

  Consider the following subjects, their syllabi, progress, and the user's deadlines to create a study schedule that maximizes learning outcomes.
  The study schedule should be realistic and take into account the time required for each topic.

  Subjects:
  {{#each subjects}}
  - Name: {{this.name}}
    Syllabus: {{this.syllabus}}
    Progress: {{this.progress}}%
  {{/each}}

  Deadlines: {{deadlines}}

  {{#if userDescription}}
  User Description: {{userDescription}}
  {{/if}}

  Generate an optimized study schedule:
  `, // Handlebars template here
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
