'use server';
/**
 * @fileOverview An AI chatbot for answering property inquiries.
 *
 * - answerPropertyInquiry - A function that handles the property inquiry process.
 * - AnswerPropertyInquiryInput - The input type for the answerPropertyInquiry function.
 * - AnswerPropertyInquiryOutput - The return type for the answerPropertyInquiry function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnswerPropertyInquiryInputSchema = z.object({
  query: z.string().describe('The inquiry from the user.'),
});
export type AnswerPropertyInquiryInput = z.infer<typeof AnswerPropertyInquiryInputSchema>;

const AnswerPropertyInquiryOutputSchema = z.object({
  answer: z.string().describe('The answer to the user inquiry.'),
});
export type AnswerPropertyInquiryOutput = z.infer<typeof AnswerPropertyInquiryOutputSchema>;

export async function answerPropertyInquiry(input: AnswerPropertyInquiryInput): Promise<AnswerPropertyInquiryOutput> {
  return answerPropertyInquiryFlow(input);
}

const prompt = ai.definePrompt({
  name: 'answerPropertyInquiryPrompt',
  input: {schema: AnswerPropertyInquiryInputSchema},
  output: {schema: AnswerPropertyInquiryOutputSchema},
  prompt: `You are a real estate expert specializing in Nigerian properties. Answer the following question about property listings, area information, and agent details:\n\nInquiry: {{{query}}}`,
});

const answerPropertyInquiryFlow = ai.defineFlow(
  {
    name: 'answerPropertyInquiryFlow',
    inputSchema: AnswerPropertyInquiryInputSchema,
    outputSchema: AnswerPropertyInquiryOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
