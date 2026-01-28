'use server';
/**
 * @fileOverview An AI-powered tutor matching service.
 *
 * - aiTutorMatch - A function that recommends tutors based on student preferences.
 * - AITutorMatchInput - The input type for the aiTutorMatch function.
 * - AITutorMatchOutput - The return type for the aiTutorMatch function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AITutorMatchInputSchema = z.object({
  learningStyle: z
    .string()
    .describe('The preferred learning style of the student.'),
  subjectRequirements: z
    .string()
    .describe('The subject requirements for the tutoring session.'),
  availability: z.string().describe('The student s availability.'),
});
export type AITutorMatchInput = z.infer<typeof AITutorMatchInputSchema>;

const AITutorMatchOutputSchema = z.object({
  tutorRecommendations: z
    .array(z.string())
    .describe('A list of tutor recommendations based on the student s preferences.'),
});
export type AITutorMatchOutput = z.infer<typeof AITutorMatchOutputSchema>;

export async function aiTutorMatch(input: AITutorMatchInput): Promise<AITutorMatchOutput> {
  return aiTutorMatchFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiTutorMatchPrompt',
  input: {schema: AITutorMatchInputSchema},
  output: {schema: AITutorMatchOutputSchema},
  prompt: `You are an AI tutor matching service that provides tutor
recommendations based on a student's learning style, subject requirements,
and availability.  Provide a list of tutors that would be a good fit for the
student, considering all factors.

Learning Style: {{{learningStyle}}}
Subject Requirements: {{{subjectRequirements}}}
Availability: {{{availability}}}`,
});

const aiTutorMatchFlow = ai.defineFlow(
  {
    name: 'aiTutorMatchFlow',
    inputSchema: AITutorMatchInputSchema,
    outputSchema: AITutorMatchOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
