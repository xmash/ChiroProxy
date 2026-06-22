'use server';
/**
 * @fileOverview A Genkit flow for generating localized SEO content for chiropractic clinics.
 *
 * - generateLocalSeoContent - A function that handles the generation of local SEO content.
 * - GenerateLocalSeoContentInput - The input type for the generateLocalSeoContent function.
 * - GenerateLocalSeoContentOutput - The return type for the generateLocalSeoContent function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateLocalSeoContentInputSchema = z.object({
  clinicName: z.string().describe('The name of the chiropractic clinic.').min(1, 'Clinic name is required.'),
  location: z
    .string()
    .describe('The primary location of the clinic (e.g., "Denver, CO").')
    .min(1, 'Location is required.'),
  keywords: z
    .array(z.string().min(1, 'Keyword cannot be empty.'))
    .describe(
      'A list of target keywords for local SEO (e.g., ["chiropractor Denver", "back pain relief Denver"]).'
    )
    .min(1, 'At least one keyword is required.'),
  contentType: z
    .enum(['metaDescription', 'gbpPost', 'localServicePageContent'])
    .describe(
      'The type of local SEO content to generate (e.g., meta description, Google Business Profile post, local service page content).'
    ),
  service: z
    .string()
    .optional()
    .describe(
      'Optional: The specific service for which to generate content (e.g., "pediatric chiropractic"). Required if contentType is "localServicePageContent".'
    ),
  clinicDescription: z
    .string()
    .describe('A brief description of the clinic, its focus, or specialties.')
    .min(1, 'Clinic description is required.'),
});
export type GenerateLocalSeoContentInput = z.infer<
  typeof GenerateLocalSeoContentInputSchema
>;

const GenerateLocalSeoContentOutputSchema = z.object({
  seoContent: z
    .string()
    .describe('The generated localized SEO content.')
    .min(1, 'Generated content cannot be empty.'),
  suggestedKeywords: z
    .array(z.string().min(1, 'Suggested keyword cannot be empty.'))
    .optional()
    .describe(
      'Optional: A list of 3-5 additional highly relevant local SEO keywords.'
    ),
});
export type GenerateLocalSeoContentOutput = z.infer<
  typeof GenerateLocalSeoContentOutputSchema
>;

export async function generateLocalSeoContent(
  input: GenerateLocalSeoContentInput
): Promise<GenerateLocalSeoContentOutput> {
  // Validate 'service' presence if contentType is 'localServicePageContent'
  if (
    input.contentType === 'localServicePageContent' &&
    !input.service
  ) {
    throw new Error(
      'The "service" field is required when contentType is "localServicePageContent".'
    );
  }
  return generateLocalSeoContentFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateLocalSeoContentPrompt',
  input: {schema: GenerateLocalSeoContentInputSchema},
  output: {schema: GenerateLocalSeoContentOutputSchema},
  prompt: `You are an expert in local SEO for chiropractic clinics. Your goal is to generate high-quality, localized SEO content that helps clinics rank higher in local search results and attract more nearby patients.

Clinic Name: {{{clinicName}}}
Location: {{{location}}}
Clinic Description: {{{clinicDescription}}}
Target Keywords: {{#each keywords}}- {{{this}}}
{{/each}}

Please generate content for the following type: {{{contentType}}}

{{#eq contentType "metaDescription"}}
Generate a compelling and concise meta description (under 160 characters) for the clinic's main website page, incorporating the clinic name, location, and primary keywords. Focus on attracting local patients.
{{/eq}}

{{#eq contentType "gbpPost"}}
Generate a Google Business Profile (GBP) update post. This post should be engaging, informative, and include a clear call to action to book an appointment or visit the website. Incorporate the clinic name, location, and relevant keywords.
{{/eq}}

{{#eq contentType "localServicePageContent"}}
Generate detailed, keyword-rich content for a local service page. The service is: {{{service}}}.
The content should be approximately 300-500 words, explain the service, its benefits, and how it addresses patient needs. Integrate the clinic name, location, and target keywords naturally throughout the text.
{{/eq}}

In addition to the main content, suggest 3-5 additional highly relevant local SEO keywords that the clinic might consider targeting.

IMPORTANT: AI should not diagnose, prescribe, or provide medical advice. It should support education, intake, admin workflows, and content generation only. Ensure the generated content adheres to this principle.

Your output must be a JSON object matching the following schema:
` + '```json\n{{jsonSchema GenerateLocalSeoContentOutputSchema}}\n```',
});

const generateLocalSeoContentFlow = ai.defineFlow(
  {
    name: 'generateLocalSeoContentFlow',
    inputSchema: GenerateLocalSeoContentInputSchema,
    outputSchema: GenerateLocalSeoContentOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
