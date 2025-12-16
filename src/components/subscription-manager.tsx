'use client';

import { useState } from 'react';
import { SUPPORTED_STOCKS } from '@/lib/stocks';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { PlusCircle } from 'lucide-react';

interface SubscriptionManagerProps {
    subscriptions: string[];
    addSubscription: (ticker: string) => void;
    isLoading: boolean;
}

export function SubscriptionManager({ subscriptions, addSubscription, isLoading }: SubscriptionManagerProps) {
  const [selectedStock, setSelectedStock] = useState('');

  const availableStocks = SUPPORTED_STOCKS.filter((stock) => !subscriptions.includes(stock));

  const handleAdd = () => {
    if (selectedStock) {
      addSubscription(selectedStock);
      setSelectedStock('');
    }
  };

  if (isLoading) {
    return <div className="text-sm text-muted-foreground">Loading...</div>;
  }

  return (
    <div className="flex w-full items-center space-x-2">
      <Select value={selectedStock} onValueChange={setSelectedStock}>
        <SelectTrigger disabled={availableStocks.length === 0}>
          <SelectValue placeholder="Select a stock" />
        </SelectTrigger>
        <SelectContent>
          {availableStocks.length > 0 ? (
            availableStocks.map((stock) => (
              <SelectItem key={stock} value={stock}>
                {stock}
              </SelectItem>
            ))
          ) : (
            <SelectItem value="none" disabled>
              All stocks subscribed
            </SelectItem>
          )}
        </SelectContent>
      </Select>
      <Button onClick={handleAdd} disabled={!selectedStock || availableStocks.length === 0}>
        <PlusCircle className="mr-2 h-4 w-4" />
        Add
      </Button>
    </div>
  );
}
