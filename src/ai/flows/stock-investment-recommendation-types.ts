import {z} from 'genkit';

export const InvestmentRecommendationInputSchema = z.object({
  tickers: z
    .array(z.string())
    .describe('An array of stock ticker symbols to analyze.'),
  investmentGoal: z
    .string()
    .describe('The user-defined goal for this investment (e.g., "long-term growth").'),
});

export type InvestmentRecommendationInput = z.infer<
  typeof InvestmentRecommendationInputSchema
>;

export const InvestmentRecommendationOutputSchema = z.object({
  investmentThesis: z
    .string()
    .describe(
      'A detailed rationale for or against investing, covering strengths, weaknesses, market position, and growth potential.'
    ),
  riskAnalysis: z
    .string()
    .describe(
      'A breakdown of potential risks, including market volatility, competition, and company-specific challenges.'
    ),
  recommendation: z
    .string()
    .describe('A clear "buy," "hold," or "sell" recommendation with a concluding summary.'),
});

export type InvestmentRecommendationOutput = z.infer<
  typeof InvestmentRecommendationOutputSchema
>;
