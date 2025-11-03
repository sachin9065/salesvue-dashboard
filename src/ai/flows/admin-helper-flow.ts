'use server';
/**
 * @fileOverview A helpful chatbot for the app admin.
 *
 * - adminHelper - A function that calls the chatbot flow.
 * - AdminHelperInput - The input type for the adminHelper function.
 * - AdminHelperOutput - The return type for the adminHelper function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AdminHelperInputSchema = z.object({
  history: z.array(z.object({
    role: z.enum(['user', 'model']),
    content: z.array(z.object({
      text: z.string(),
    })),
  })).describe('The chat history.'),
  message: z.string().describe('The latest message from the user.'),
});
export type AdminHelperInput = z.infer<typeof AdminHelperInputSchema>;

export type AdminHelperOutput = string;

export async function adminHelper(input: AdminHelperInput): Promise<AdminHelperOutput> {
  return adminHelperFlow(input);
}

const adminHelperFlow = ai.defineFlow(
  {
    name: 'adminHelperFlow',
    inputSchema: AdminHelperInputSchema,
    outputSchema: z.string(),
  },
  async ({ history, message }) => {
    const response = await ai.generate({
      prompt: message,
      history: history,
      system: `You are a helpful assistant for an admin using the "SalesVue" application.
Your goal is to make it easy for the admin to manage employee data.
You can answer questions about the app's features and help with data entry.
The app has an employee performance dashboard, an analytics page, and a customer/user list.
The user can add new employees via a form.

Keep your responses concise and helpful.
`,
    });
    return response.text;
  }
);
