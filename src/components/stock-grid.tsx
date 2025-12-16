'use client';

import { useStockPrices } from '@/hooks/use-stock-prices';
import { StockCard } from './stock-card';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';

interface StockGridProps {
    subscriptions: string[];
    removeSubscription: (ticker: string) => void;
    isLoading: boolean;
}

export function StockGrid({ subscriptions, removeSubscription, isLoading }: StockGridProps) {
  const prices = useStockPrices(subscriptions);

  if (isLoading) {
    return (
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3">
        {[...Array(3)].map((_, i) => (
          <Card key={i}>
            <CardHeader>
              <Skeleton className="h-6 w-20" />
            </CardHeader>
            <CardContent>
              <Skeleton className="h-8 w-32" />
            </CardContent>
          </Card>
        ))}
      </div>
    );
  }

  if (subscriptions.length === 0) {
    return (
      <div className="flex items-center justify-center rounded-lg border border-dashed p-8 text-center text-muted-foreground">
        You are not subscribed to any stocks. Add stocks to see them here.
      </div>
    );
  }

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3">
      {subscriptions.map((ticker) =>
        prices[ticker] ? (
          <StockCard key={ticker} ticker={ticker} priceData={prices[ticker]} onUnsubscribe={removeSubscription} />
        ) : (
          <Card key={ticker}>
            <CardHeader>
              <CardTitle>{ticker}</CardTitle>
            </CardHeader>
            <CardContent>
              <Skeleton className="h-8 w-32" />
            </CardContent>
          </Card>
        )
      )}
    </div>
  );
}
