'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowUp, ArrowDown, X } from 'lucide-react';
import { Area, AreaChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { useTheme } from 'next-themes';

interface StockCardProps {
  ticker: string;
  priceData: {
    price: number;
    change: number;
    history: { time: number; price: number }[];
  };
  onUnsubscribe: (ticker: string) => void;
}

export function StockCard({ ticker, priceData, onUnsubscribe }: StockCardProps) {
  const { price, change, history } = priceData;
  const isUp = change >= 0;
  const { resolvedTheme } = useTheme();

  const chartColor = isUp ? 'hsl(var(--accent))' : 'hsl(var(--destructive))';
  const chartColorMuted = isUp ? 'hsl(var(--accent) / 0.1)' : 'hsl(var(--destructive) / 0.1)';

  return (
    <Card className="relative transition-all hover:shadow-md hover:-translate-y-1 flex flex-col">
      <Button
        variant="ghost"
        size="icon"
        className="absolute top-2 right-2 h-7 w-7 text-muted-foreground hover:text-foreground z-10"
        onClick={() => onUnsubscribe(ticker)}
        aria-label={`Unsubscribe from ${ticker}`}
      >
        <X className="h-4 w-4" />
      </Button>
      <CardHeader className="pb-2">
        <CardTitle className="font-headline text-2xl">{ticker}</CardTitle>
        <div className="flex items-baseline gap-2">
          <p className="text-3xl font-bold tracking-tight">
            ${price.toFixed(2)}
          </p>
          <div
            className={`flex items-center gap-1 text-sm font-medium ${
              isUp ? 'text-[hsl(var(--accent))]' : 'text-[hsl(var(--destructive))]'
            }`}
          >
            {isUp ? <ArrowUp className="h-4 w-4" /> : <ArrowDown className="h-4 w-4" />}
            <span className="transition-colors duration-500">{change.toFixed(3)} ({((change / price) * 100).toFixed(2)}%)</span>
          </div>
        </div>
      </CardHeader>
      <CardContent className="flex-grow flex flex-col justify-end pt-0">
        <div className="h-24 -mx-6 -mb-6">
           <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={history} margin={{ top: 5, right: 0, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id={`gradient-${ticker}`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={chartColor} stopOpacity={0.6}/>
                  <stop offset="95%" stopColor={chartColor} stopOpacity={0}/>
                </linearGradient>
              </defs>
              <Tooltip
                contentStyle={{
                  backgroundColor: resolvedTheme === 'dark' ? '#0f172a' : '#ffffff',
                  borderColor: '#334155',
                  fontSize: '12px',
                  borderRadius: '0.5rem',
                }}
                labelFormatter={(value) => new Date(value).toLocaleTimeString()}
                formatter={(value: number) => [`$${value.toFixed(2)}`, 'Price']}
              />
              <Area type="monotone" dataKey="price" stroke={chartColor} strokeWidth={2} fillOpacity={1} fill={`url(#gradient-${ticker})`} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}
