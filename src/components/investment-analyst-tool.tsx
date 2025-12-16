'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { SUPPORTED_STOCKS } from '@/lib/stocks';
import { getInvestmentRecommendation, type InvestmentRecommendationOutput } from '@/ai/flows/stock-investment-recommendation';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Lightbulb, AlertTriangle, Loader2, BrainCircuit, Check, Plus, X } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';

export function InvestmentAnalystTool() {
  const [selectedStocks, setSelectedStocks] = useState<string[]>([]);
  const [investmentGoal, setInvestmentGoal] = useState('');
  const [analysis, setAnalysis] = useState<InvestmentRecommendationOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [stockToAdd, setStockToAdd] = useState('');


  const handleAddStock = (stock: string) => {
    if (stock && selectedStocks.length < 3 && !selectedStocks.includes(stock)) {
      setSelectedStocks([...selectedStocks, stock]);
    }
    setStockToAdd('');
  };

  const handleRemoveStock = (stock: string) => {
    setSelectedStocks(selectedStocks.filter(s => s !== stock));
  };
  
  const handleGetAnalysis = async () => {
    if (selectedStocks.length === 0 || !investmentGoal) {
      setError('Please select at least one stock and define your investment goal.');
      return;
    }
    setIsLoading(true);
    setError(null);
    setAnalysis(null);
    try {
      const result = await getInvestmentRecommendation({ tickers: selectedStocks, investmentGoal });
      setAnalysis(result);
    } catch (e) {
      console.error(e);
      setError('Failed to get analysis. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const availableStocks = SUPPORTED_STOCKS.filter(s => !selectedStocks.includes(s));

  return (
    <div className="space-y-4">
      <div className="space-y-2">
        <label className="text-sm font-medium">Stocks to Analyze (up to 3)</label>
        <div className="flex items-center space-x-2">
          <Select onValueChange={handleAddStock} value={stockToAdd}>
            <SelectTrigger disabled={selectedStocks.length >= 3}>
              <SelectValue placeholder="Add a stock..." />
            </SelectTrigger>
            <SelectContent>
              {availableStocks.map((stock) => (
                <SelectItem key={stock} value={stock}>
                  {stock}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="flex flex-wrap gap-2 pt-2 min-h-[26px]">
            {selectedStocks.map(stock => (
                <Badge key={stock} variant="secondary" className="pl-2">
                    {stock}
                    <button onClick={() => handleRemoveStock(stock)} className="ml-1 rounded-full p-0.5 hover:bg-muted-foreground/20">
                        <X className="h-3 w-3" />
                    </button>
                </Badge>
            ))}
        </div>
      </div>
      
      <div className="space-y-2">
        <label htmlFor="investment-goal" className="text-sm font-medium">Investment Goal</label>
        <Input 
          id="investment-goal"
          placeholder="e.g., Long-term growth, quick gains"
          value={investmentGoal}
          onChange={(e) => setInvestmentGoal(e.target.value)}
        />
      </div>

      <Button onClick={handleGetAnalysis} disabled={selectedStocks.length === 0 || !investmentGoal || isLoading} className="w-full">
        {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <BrainCircuit className="mr-2 h-4 w-4" />}
        Analyze
      </Button>

      {error && (
        <Alert variant="destructive">
          <AlertTriangle className="h-4 w-4" />
          <AlertTitle>Error</AlertTitle>
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      {analysis && (
        <Card className="mt-4">
          <CardContent className="space-y-6 p-6">
            <div>
              <h3 className="font-semibold text-lg flex items-center mb-2"><Lightbulb className="mr-2 h-5 w-5 text-primary"/> Investment Thesis</h3>
              <p className="text-sm text-muted-foreground">{analysis.investmentThesis}</p>
            </div>
            <div>
              <h3 className="font-semibold text-lg flex items-center mb-2"><AlertTriangle className="mr-2 h-5 w-5 text-destructive"/> Risk Analysis</h3>
              <p className="text-sm text-muted-foreground">{analysis.riskAnalysis}</p>
            </div>
            <div>
              <h3 className="font-semibold text-lg flex items-center mb-2"><Check className="mr-2 h-5 w-5 text-accent"/> Recommendation</h3>
              <p className="text-sm text-muted-foreground">{analysis.recommendation}</p>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
