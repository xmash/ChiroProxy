'use server';
/**
 * @fileOverview A Genkit flow for generating informative and engaging chiropractic blog posts.
 *
 * - generateChiropracticBlogPost - A function that handles the blog post generation process.
 * - GenerateChiropracticBlogPostInput - The input type for the generateChiropracticBlogPost function.
 * - GenerateChiropracticBlogPostOutput - The return type for the generateChiropracticBlogPost function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateChiropracticBlogPostInputSchema = z.object({
  topic: z
    .string()
    .describe('The main topic or subject of the blog post, e.g., "benefits of chiropractic for headaches".'),
  keywords: z
    .array(z.string())
    .optional()
    .describe('Optional SEO keywords to incorporate into the blog post.'),
  tone: z
    .enum(['professional', 'friendly', 'authoritative', 'empathetic', 'casual'])
    .optional()
    .describe('The desired tone of voice for the blog post.'),
  length: z
    .enum(['short', 'medium', 'long'])
    .optional()
    .describe('Desired length of the blog post. Short (approx. 300 words), Medium (approx. 700 words), Long (approx. 1200 words).'),
  targetAudience: z
    .string()
    .optional()
    .describe('The specific target audience for the blog post (e.g., "new patients", "pregnant women", "athletes").'),
});
export type GenerateChiropracticBlogPostInput = z.infer<
  typeof GenerateChiropracticBlogPostInputSchema
>;

const GenerateChiropracticBlogPostOutputSchema = z.object({
  title: z.string().describe('Catchy and SEO-friendly title for the blog post.'),
  slug: z.string().describe('URL-friendly slug for the blog post, derived from the title.'),
  content: z.array(z.string()).describe('The main body of the blog post, broken into paragraphs.'),
  summary: z.string().describe('A concise summary of the blog post content.'),
  seoMetaDescription: z.string().describe('An SEO-optimized meta description for the blog post.'),
  keywordsUsed: z
    .array(z.string())
    .describe('A list of keywords that were successfully integrated into the blog post for SEO purposes.'),
});
export type GenerateChiropracticBlogPostOutput = z.infer<
  typeof GenerateChiropracticBlogPostOutputSchema
>;

export async function generateChiropracticBlogPost(
  input: GenerateChiropracticBlogPostInput
): Promise<GenerateChiropracticBlogPostOutput> {
  return generateChiropracticBlogPostFlow(input);
}

const generateChiropracticBlogPostPrompt = ai.definePrompt({
  name: 'generateChiropracticBlogPostPrompt',
  input: {schema: GenerateChiropracticBlogPostInputSchema},
  output: {schema: GenerateChiropracticBlogPostOutputSchema},
  prompt: `You are an expert chiropractic content writer for ChiroProxy.com, specializing in creating informative, engaging, and SEO-friendly blog posts for chiropractic clinics.

Your task is to generate a comprehensive blog post based on the provided topic and additional details. Ensure the content is accurate, easy to understand, and aligns with the professional yet approachable tone of a modern chiropractic practice. The output MUST strictly adhere to the JSON schema provided.

IMPORTANT MEDICAL DISCLAIMER: This AI is designed to support content creation and administrative workflows. It does not diagnose, treat, or provide medical advice. All content generated is for educational or informational purposes only and should not be used as a substitute for professional medical advice, diagnosis, or treatment. Always seek the advice of your chiropractor or other qualified health provider with any questions you may have regarding a medical condition.

Topic: {{{topic}}}

{{#if keywords}}SEO Keywords to include: {{#each keywords}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}.{{/if}}
{{#if tone}}Tone of voice: {{{tone}}}.{{/if}}
{{#if length}}Desired length: {{{length}}} (approximate word count as specified in the schema description for each length).{{/if}}
{{#if targetAudience}}Target Audience: {{{targetAudience}}}.{{/if}}

Focus on providing value to the reader, encouraging engagement, and gently prompting them to consider chiropractic care. Ensure the slug is URL-friendly and contains key terms from the title. The content should be split into logical paragraphs.`,
});

const generateChiropracticBlogPostFlow = ai.defineFlow(
  {
    name: 'generateChiropracticBlogPostFlow',
    inputSchema: GenerateChiropracticBlogPostInputSchema,
    outputSchema: GenerateChiropracticBlogPostOutputSchema,
  },
  async input => {
    const {output} = await generateChiropracticBlogPostPrompt(input);
    if (!output) {
      throw new Error('Failed to generate blog post content.');
    }
    return output;
  }
);
