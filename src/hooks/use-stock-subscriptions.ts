'use client';

import { useState, useEffect, useCallback } from 'react';
import { useUser } from '@/firebase';

export const useStockSubscriptions = () => {
  const { user } = useUser();
  const [subscriptions, setSubscriptions] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const getStorageKey = useCallback(() => {
    if (!user) return null;
    return `stockstream_subscriptions_${user.uid}`;
  }, [user]);

  useEffect(() => {
    const storageKey = getStorageKey();
    if (storageKey) {
      setIsLoading(true);
      try {
        const storedSubscriptions = localStorage.getItem(storageKey);
        if (storedSubscriptions) {
          setSubscriptions(JSON.parse(storedSubscriptions));
        } else {
          // Default stocks for new users
          setSubscriptions(['GOOG', 'TSLA']);
        }
      } catch (error) {
        console.error('Failed to load subscriptions from localStorage', error);
        // Fallback for corrupted data
        setSubscriptions(['GOOG', 'TSLA']);
      } finally {
        setIsLoading(false);
      }
    } else {
        // If there's no user, clear subscriptions and stop loading.
        setSubscriptions([]);
        setIsLoading(false);
    }
  }, [getStorageKey]);

  useEffect(() => {
    const storageKey = getStorageKey();
    if (storageKey && !isLoading) {
      localStorage.setItem(storageKey, JSON.stringify(subscriptions));
    }
  }, [subscriptions, getStorageKey, isLoading]);

  const addSubscription = (ticker: string) => {
    setSubscriptions((prev) => (prev.includes(ticker) ? prev : [...prev, ticker]));
  };

  const removeSubscription = (ticker: string) => {
    setSubscriptions((prev) => prev.filter((t) => t !== ticker));
  };

  return { subscriptions, addSubscription, removeSubscription, isLoading };
};
