'use server';
/**
 * @fileOverview A Genkit flow for generating professional and relevant content for chiropractic clinic website pages.
 *
 * - generateClinicWebsiteContent - A function that handles the content generation process.
 * - GenerateClinicWebsiteContentInput - The input type for the generateClinicWebsiteContent function.
 * - GenerateClinicWebsiteContentOutput - The return type for the generateClinicWebsiteContent function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateClinicWebsiteContentInputSchema = z.object({
  clinicName: z.string().describe('The name of the chiropractic clinic.'),
  clinicServices: z.string().describe('A detailed description of the services the clinic offers.'),
  pageType: z
    .enum(['About Us', 'Services', 'FAQ', 'Patient Education', 'Blog Post'])
    .describe('The type of website page for which content needs to be generated.'),
  tone: z
    .string()
    .optional()
    .describe('The desired tone for the content (e.g., professional, friendly, empathetic, educational).'),
  additionalInfo: z
    .string()
    .optional()
    .describe('Any additional specific information or keywords to include in the content.'),
});
export type GenerateClinicWebsiteContentInput = z.infer<typeof GenerateClinicWebsiteContentInputSchema>;

const GenerateClinicWebsiteContentOutputSchema = z.object({
  suggestedHeadline: z.string().describe('A suggested headline for the generated page content.'),
  content: z.string().describe('The generated website content for the specified page type.'),
});
export type GenerateClinicWebsiteContentOutput = z.infer<typeof GenerateClinicWebsiteContentOutputSchema>;

export async function generateClinicWebsiteContent(
  input: GenerateClinicWebsiteContentInput
): Promise<GenerateClinicWebsiteContentOutput> {
  return generateClinicWebsiteContentFlow(input);
}

const generateClinicWebsiteContentPrompt = ai.definePrompt({
  name: 'generateClinicWebsiteContentPrompt',
  input: {schema: GenerateClinicWebsiteContentInputSchema},
  output: {schema: GenerateClinicWebsiteContentOutputSchema},
  prompt: `You are an expert content writer for chiropractic clinics, specialized in creating engaging, informative, and professional website copy that is HIPAA-conscious and avoids medical diagnosis or advice.

Your task is to generate content for a specific page type for a chiropractic clinic. The content should be tailored to the clinic's services and desired tone.

Important Medical Disclaimer: AI generated content should NOT diagnose, prescribe, or provide medical advice. It should support education, intake, administrative workflows, and content generation only. Ensure your output aligns with this disclaimer.

Clinic Name: {{{clinicName}}}
Clinic Services: {{{clinicServices}}}
Page Type: {{{pageType}}}

{{#if tone}}Desired Tone: {{{tone}}}{{/if}}
{{#if additionalInfo}}Additional Information/Keywords: {{{additionalInfo}}}{{/if}}

Generate a suggested headline and the main content for the '{{{pageType}}}' page. Ensure the language is appropriate for a healthcare website, focusing on patient education, wellness, and the benefits of chiropractic care without making direct medical claims or offering diagnostic services.

If the page type is 'FAQ', provide at least 3-5 common questions and their answers. If it is 'Patient Education', provide an informative article or section related to general chiropractic wellness topics.
`,
});

const generateClinicWebsiteContentFlow = ai.defineFlow(
  {
    name: 'generateClinicWebsiteContentFlow',
    inputSchema: GenerateClinicWebsiteContentInputSchema,
    outputSchema: GenerateClinicWebsiteContentOutputSchema,
  },
  async input => {
    const {output} = await generateClinicWebsiteContentPrompt(input);
    return output!;
  }
);
