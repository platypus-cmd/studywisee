'use server';

import {
  generateOptimizedStudySchedule,
  type GenerateOptimizedStudyScheduleInput,
} from '@/ai/flows/generate-optimized-study-schedule';

export async function getStudySchedule(input: GenerateOptimizedStudyScheduleInput) {
  try {
    console.log('Generating study schedule with input:', input);
    const result = await generateOptimizedStudySchedule(input);
    return { success: true, data: result.schedule };
  } catch (error) {
    console.error('Error generating study schedule:', error);
    const errorMessage = error instanceof Error ? error.message : 'An unknown error occurred.';
    return { success: false, error: `Failed to generate schedule. ${errorMessage}` };
  }
}
