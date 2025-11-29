
'use server';

import { 
  getPersonalizedLearningResources as getPersonalizedLearningResourcesFlow,
  type PersonalizedLearningResourcesInput,
  type PersonalizedLearningResourcesOutput
} from '@/ai/flows/personalized-learning-resources';

export async function getPersonalizedLearningResources(input: PersonalizedLearningResourcesInput): Promise<PersonalizedLearningResourcesOutput> {
  try {
    const result = await getPersonalizedLearningResourcesFlow(input);
    return result;
  } catch (error) {
    console.error('Error in getPersonalizedLearningResources server action:', error);
    throw new Error('Failed to generate learning resources.');
  }
}
