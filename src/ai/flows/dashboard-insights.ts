'use server';

/**
 * @fileOverview Provides automated analysis and summarization of logbook data to suggest key insights and trends affecting project efficiency and potential risks.
 *
 * - getDashboardInsights - A function that analyzes logbook data and provides insights.
 * - DashboardInsightsInput - The input type for the getDashboardInsights function.
 * - DashboardInsightsOutput - The return type for the getDashboardInsights function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit/zod';

const DashboardInsightsInputSchema = z.object({
  logbookDataSummary: z
    .string()
    .describe(
      'A summary of the logbook data, including key metrics, trends, and recent entries.'
    ),
});
export type DashboardInsightsInput = z.infer<typeof DashboardInsightsInputSchema>;

const DashboardInsightsOutputSchema = z.object({
  keyInsights: z
    .string()
    .describe(
      'Key insights and trends identified in the logbook data that could impact project efficiency or highlight potential risks.'
    ),
  potentialRisks: z
    .string()
    .describe(
      'Potential risks identified based on the logbook data analysis.'
    ),
  efficiencyRecommendations: z
    .string()
    .describe(
      'Recommendations for improving project efficiency based on the analyzed logbook data.'
    ),
});
export type DashboardInsightsOutput = z.infer<typeof DashboardInsightsOutputSchema>;

export async function getDashboardInsights(
  input: DashboardInsightsInput
): Promise<DashboardInsightsOutput> {
  return dashboardInsightsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'dashboardInsightsPrompt',
  input: {schema: DashboardInsightsInputSchema},
  output: {schema: DashboardInsightsOutputSchema},
  prompt: `You are an AI assistant specialized in analyzing project logbook data and providing actionable insights. Given the following summary of logbook data, identify key trends, potential risks, and recommendations for improving project efficiency.

Logbook Data Summary: {{{logbookDataSummary}}}

Analyze the data and provide:
1. Key Insights: Identify the most significant trends and patterns in the data.
2. Potential Risks: Highlight any potential risks that could impact the project.
3. Efficiency Recommendations: Suggest actionable steps to improve project efficiency.

Ensure your analysis is clear, concise, and focused on providing practical value to project managers.
`,
});

const dashboardInsightsFlow = ai.defineFlow(
  {
    name: 'dashboardInsightsFlow',
    inputSchema: DashboardInsightsInputSchema,
    outputSchema: DashboardInsightsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
