'use server';
/**
 * @fileOverview A helpful chatbot for the app.
 *
 * - chatbotFlow - A function that calls the chatbot flow.
 * - ChatbotInput - The input type for the chatbotFlow function.
 * - ChatbotOutput - The return type for the chatbotFlow function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ChatbotInputSchema = z.object({
  history: z.array(z.object({
    role: z.enum(['user', 'model']),
    content: z.array(z.object({
      text: z.string(),
    })),
  })).describe('The chat history.'),
  message: z.string().describe('The latest message from the user.'),
});
export type ChatbotInput = z.infer<typeof ChatbotInputSchema>;

export type ChatbotOutput = string;

export async function chatbot(input: ChatbotInput): Promise<ChatbotOutput> {
  return chatbotFlow(input);
}

const chatbotFlow = ai.defineFlow(
  {
    name: 'chatbotFlow',
    inputSchema: ChatbotInputSchema,
    outputSchema: z.string(),
  },
  async ({ history, message }) => {
    const response = await ai.generate({
      prompt: message,
      history: history,
      system: `You are a helpful assistant for the "SalesVue" application.
Your goal is to assist any user with questions about the application.
The app features an employee performance dashboard, an analytics page, and a customer list.
Users can be signed in as an employee, a customer, or an anonymous user.

Keep your responses concise and friendly.
`,
    });
    return response.text;
  }
);
