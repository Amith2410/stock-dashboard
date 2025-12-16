'use client';

import { useState, useEffect, useMemo } from 'react';

const HISTORY_LENGTH = 20;

interface StockPriceData {
  price: number;
  change: number;
  history: { time: number; price: number }[];
}

interface StockPrices {
  [ticker: string]: StockPriceData;
}

const getNewPrice = (oldPrice: number) => {
  const volatility = 0.02; // 2%
  const rand = Math.random() - 0.5;
  const change = oldPrice * volatility * rand;
  const newPrice = oldPrice + change;
  return { price: Math.max(newPrice, 1), change };
};

export const useStockPrices = (tickers: string[]) => {
  const [prices, setPrices] = useState<StockPrices>({});
  
  const tickerString = useMemo(() => tickers.join(','), [tickers]);

  useEffect(() => {
    const initialPrices: StockPrices = {};
    const now = Date.now();
    tickers.forEach((ticker) => {
        const basePrice = Math.random() * (1000 - 100) + 100;
        const history: { time: number; price: number }[] = [];
        let currentPrice = basePrice;
        for (let i = 0; i < HISTORY_LENGTH; i++) {
            history.unshift({ time: now - (HISTORY_LENGTH - i) * 1000, price: currentPrice });
            const { price } = getNewPrice(currentPrice);
            currentPrice = price;
        }

      initialPrices[ticker] = {
        price: history[history.length-1].price,
        change: 0,
        history: history,
      };
    });
    setPrices(initialPrices);
  }, [tickerString]);

  useEffect(() => {
    if (tickers.length === 0) return;

    const interval = setInterval(() => {
        const now = Date.now();
      setPrices((currentPrices) => {
        const newPrices: StockPrices = { ...currentPrices };
        tickers.forEach((ticker) => {
          const oldData = currentPrices[ticker] || { price: Math.random() * (1000-100)+100, history: []};
          const { price: newPrice, change } = getNewPrice(oldData.price);
          const newHistory = [...oldData.history, { time: now, price: newPrice }].slice(-HISTORY_LENGTH);
          newPrices[ticker] = { price: newPrice, change, history: newHistory };
        });
        return newPrices;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [tickerString]);

  return prices;
};
