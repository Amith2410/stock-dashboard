'use server';
/**
 * @fileOverview An AI agent that provides a detailed stock investment recommendation.
 *
 * - getInvestmentRecommendation - A function that returns a detailed investment analysis.
 */

import {ai} from '@/ai/genkit';
import {
  InvestmentRecommendationInputSchema,
  type InvestmentRecommendationInput,
  InvestmentRecommendationOutputSchema,
  type InvestmentRecommendationOutput,
} from './stock-investment-recommendation-types';


export async function getInvestmentRecommendation(input: InvestmentRecommendationInput): Promise<InvestmentRecommendationOutput> {
  return investmentRecommendationFlow(input);
}

const prompt = ai.definePrompt({
  name: 'investmentRecommendationPrompt',
  input: {schema: InvestmentRecommendationInputSchema},
  output: {schema: InvestmentRecommendationOutputSchema},
  model: 'googleai/gemini-2.5-flash',
  prompt: `You are an expert financial analyst. A user wants you to analyze the following stocks: {{#each tickers}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}.

  The user's investment goal is: {{{investmentGoal}}}.
  
  Based on this information, provide a comprehensive investment analysis. Your response must include:
  1.  **Investment Thesis:** A detailed rationale for or against investing. Cover the strengths and weaknesses of the companies, market position, and growth potential.
  2.  **Risk Analysis:** A breakdown of potential risks, including market volatility, competition, and any company-specific challenges.
  3.  **Recommendation:** A clear "buy," "hold," or "sell" recommendation. Conclude with a summary of why you are making this recommendation based on the user's goal.`,
});

const investmentRecommendationFlow = ai.defineFlow(
  {
    name: 'investmentRecommendationFlow',
    inputSchema: InvestmentRecommendationInputSchema,
    outputSchema: InvestmentRecommendationOutputSchema,
  },
  async (input) => {
    const {output} = await prompt(input);
    return output!;
  }
);
