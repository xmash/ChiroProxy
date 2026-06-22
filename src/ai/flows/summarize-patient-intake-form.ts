'use server';
/**
 * @fileOverview A Genkit flow to summarize key information from new patient intake forms.
 *
 * - summarizePatientIntakeForm - A function that handles the patient intake form summarization process.
 * - SummarizePatientIntakeFormInput - The input type for the summarizePatientIntakeForm function.
 * - SummarizePatientIntakeFormOutput - The return type for the summarizePatientIntakeForm function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizePatientIntakeFormInputSchema = z.object({
  intakeFormContent: z.string().describe('The full content of the patient intake form.'),
});
export type SummarizePatientIntakeFormInput = z.infer<typeof SummarizePatientIntakeFormInputSchema>;

const SummarizePatientIntakeFormOutputSchema = z.object({
  patientName: z.string().describe('The full name of the patient. If not explicitly stated, infer from context.'),
  dateOfBirth: z.string().nullable().describe('The patient\'s date of birth, if available. Format as YYYY-MM-DD.'),
  contactInfo: z.string().nullable().describe('Summarized contact information (e.g., phone, email, address).'),
  chiefComplaint: z.string().describe('The primary reason the patient is seeking chiropractic care.'),
  symptoms: z.array(z.string()).describe('A list of reported symptoms.'),
  medicalHistorySummary: z.string().describe('A brief summary of relevant past medical history, conditions, and surgeries.'),
  medications: z.array(z.string()).describe('A list of current medications the patient is taking.'),
  allergies: z.array(z.string()).describe('A list of known allergies.'),
  previousChiropracticCare: z.string().describe('Summary of any previous chiropractic care.'),
  treatmentGoals: z.string().describe('What the patient hopes to achieve with chiropractic care.'),
  redFlagsOrConcerns: z.string().describe('Any immediate red flags, contraindications, or significant concerns noted in the form that require immediate attention. State "None" if no obvious red flags are present.'),
});
export type SummarizePatientIntakeFormOutput = z.infer<typeof SummarizePatientIntakeFormOutputSchema>;

export async function summarizePatientIntakeForm(
  input: SummarizePatientIntakeFormInput
): Promise<SummarizePatientIntakeFormOutput> {
  return summarizePatientIntakeFormFlow(input);
}

const prompt = ai.definePrompt({
  name: 'summarizePatientIntakeFormPrompt',
  input: {schema: SummarizePatientIntakeFormInputSchema},
  output: {schema: SummarizePatientIntakeFormOutputSchema},
  prompt: `You are an AI assistant for a chiropractic clinic. Your task is to extract and summarize key information from a new patient intake form.

IMPORTANT: Do not attempt to diagnose, prescribe, or provide any medical advice. Your role is purely to summarize factual information provided by the patient.

Summarize the following patient intake form content into the specified JSON format.

Patient Intake Form Content:
---
{{{intakeFormContent}}}
---`,
});

const summarizePatientIntakeFormFlow = ai.defineFlow(
  {
    name: 'summarizePatientIntakeFormFlow',
    inputSchema: SummarizePatientIntakeFormInputSchema,
    outputSchema: SummarizePatientIntakeFormOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
