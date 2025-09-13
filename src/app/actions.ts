'use server';

import { generateEmotionalAnalogy } from '@/ai/flows/generate-emotional-analogy';
import { z } from 'zod';

const NGN_PER_USD = 1500; // Placeholder for real-time currency conversion API

const actionStateSchema = z.object({
  analogies: z.array(z.string()).optional(),
  error: z.string().optional(),
  timestamp: z.number().optional(),
});

export type ActionState = z.infer<typeof actionStateSchema>;

export async function generateAnalogiesAction(
  prevState: ActionState,
  formData: FormData
): Promise<ActionState> {
  const schema = z.object({
    amount: z.coerce.number().positive({ message: 'Please enter a positive amount.' }),
    currency: z.enum(['NGN', 'USD']),
  });

  const validatedFields = schema.safeParse({
    amount: formData.get('amount'),
    currency: formData.get('currency'),
  });

  if (!validatedFields.success) {
    const errorMessages = validatedFields.error.flatten().fieldErrors;
    return {
      error: errorMessages.amount?.join(', ') || errorMessages.currency?.join(', ') || 'Invalid input.',
      timestamp: Date.now(),
    };
  }
  
  const { amount, currency } = validatedFields.data;
  
  // Placeholder for real currency conversion API call
  const amountInNgn = currency === 'USD' ? amount * NGN_PER_USD : amount;

  try {
    const result = await generateEmotionalAnalogy({ amount: amountInNgn });
    if (result.analogies && result.analogies.length > 0) {
      return { analogies: result.analogies, timestamp: Date.now() };
    }
    return { error: 'Could not generate any analogies for this amount.', timestamp: Date.now() };
  } catch (e) {
    console.error(e);
    return { error: 'An unexpected error occurred. Please try again later.', timestamp: Date.now() };
  }
}
