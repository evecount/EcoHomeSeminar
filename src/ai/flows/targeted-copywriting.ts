'use server';

/**
 * @fileOverview A targeted copywriting AI agent that adjusts promotional and body copy based on user segmentation.
 *
 * - generateTargetedCopy - A function that generates targeted copy for the EcoHome Seminar.
 * - TargetedCopyInput - The input type for the generateTargetedCopy function.
 * - TargetedCopyOutput - The return type for the generateTargetedCopy function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const TargetedCopyInputSchema = z.object({
  isHomeowner: z.boolean().describe('Whether the user is a homeowner.'),
  hasChildren: z.boolean().describe('Whether the user has children.'),
  isExpecting: z.boolean().describe('Whether the user is expecting a child.'),
  hasPets: z.boolean().describe('Whether the user has pets.'),
  baseCopy: z.string().describe('The base promotional copy to be adjusted.'),
});
export type TargetedCopyInput = z.infer<typeof TargetedCopyInputSchema>;

const TargetedCopyOutputSchema = z.object({
  targetedCopy: z.string().describe('The adjusted promotional copy.'),
});
export type TargetedCopyOutput = z.infer<typeof TargetedCopyOutputSchema>;

export async function generateTargetedCopy(input: TargetedCopyInput): Promise<TargetedCopyOutput> {
  return targetedCopyFlow(input);
}

const prompt = ai.definePrompt({
  name: 'targetedCopyPrompt',
  input: {schema: TargetedCopyInputSchema},
  output: {schema: TargetedCopyOutputSchema},
  prompt: `You are an expert copywriter specializing in creating targeted marketing messages.

You will receive a base promotional copy and information about the user's life stage (homeowner, children, expecting, pets).
Based on this information, you will adjust the base copy to emphasize the benefits of the EcoHome Seminar that are most relevant to the user.

Base Copy: {{{baseCopy}}}

User Profile:
- Homeowner: {{#if isHomeowner}}Yes{{else}}No{{/if}}
- Has Children: {{#if hasChildren}}Yes{{else}}No{{/if}}
- Expecting: {{#if isExpecting}}Yes{{else}}No{{/if}}
- Has Pets: {{#if hasPets}}Yes{{else}}No{{/if}}

Targeted Copy:`,
});

const targetedCopyFlow = ai.defineFlow(
  {
    name: 'targetedCopyFlow',
    inputSchema: TargetedCopyInputSchema,
    outputSchema: TargetedCopyOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
