'use server';

/**
 * @fileOverview Personalized learning resources flow for farmers.
 *
 * - getPersonalizedLearningResources - A function that returns personalized learning resources for a farmer.
 * - PersonalizedLearningResourcesInput - The input type for the getPersonalizedLearningResources function.
 * - PersonalizedLearningResourcesOutput - The return type for the getPersonalizedLearningResources function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizedLearningResourcesInputSchema = z.object({
  farmerId: z.string().describe('The ID of the farmer.'),
  productListings: z.array(z.string()).describe('The list of product listings of the farmer.'),
  pastOrders: z.array(z.string()).describe('The list of past orders of the farmer.'),
});
export type PersonalizedLearningResourcesInput = z.infer<typeof PersonalizedLearningResourcesInputSchema>;

const PersonalizedLearningResourcesOutputSchema = z.object({
  learningResources: z.array(z.string()).describe('The list of personalized learning resources for the farmer.'),
});
export type PersonalizedLearningResourcesOutput = z.infer<typeof PersonalizedLearningResourcesOutputSchema>;

export async function getPersonalizedLearningResources(input: PersonalizedLearningResourcesInput): Promise<PersonalizedLearningResourcesOutput> {
  return personalizedLearningResourcesFlow(input);
}

const prompt = ai.definePrompt({
  name: 'personalizedLearningResourcesPrompt',
  input: {schema: PersonalizedLearningResourcesInputSchema},
  output: {schema: PersonalizedLearningResourcesOutputSchema},
  prompt: `You are an AI assistant that provides personalized learning resources to farmers based on their product listings and past orders.

  Provide a list of learning resources that will help the farmer improve their products and increase sales.

  Product Listings: {{{productListings}}}
  Past Orders: {{{pastOrders}}}
  `,
});

const personalizedLearningResourcesFlow = ai.defineFlow(
  {
    name: 'personalizedLearningResourcesFlow',
    inputSchema: PersonalizedLearningResourcesInputSchema,
    outputSchema: PersonalizedLearningResourcesOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
