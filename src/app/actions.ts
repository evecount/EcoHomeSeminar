'use server';

import { generateTargetedCopy, type TargetedCopyInput } from '@/ai/flows/targeted-copywriting';

export async function getTargetedCopy(input: TargetedCopyInput) {
    try {
        const result = await generateTargetedCopy(input);
        return { success: true, data: result };
    } catch (error) {
        console.error('Error generating targeted copy:', error);
        return { success: false, error: 'Failed to generate personalized message. Please try again.' };
    }
}
