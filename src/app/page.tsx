'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Header } from '@/components/header';
import { StockGrid } from '@/components/stock-grid';
import { SubscriptionManager } from '@/components/subscription-manager';
import { InvestmentAnalystTool } from '@/components/investment-analyst-tool';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { useUser } from '@/firebase';
import { useStockSubscriptions } from '@/hooks/use-stock-subscriptions';

export default function Dashboard() {
  const { user, isUserLoading } = useUser();
  const router = useRouter();
  const { subscriptions, addSubscription, removeSubscription, isLoading: isLoadingSubscriptions } = useStockSubscriptions();
  
  useEffect(() => {
    if (!isUserLoading && !user) {
      router.push('/login');
    }
  }, [user, isUserLoading, router]);

  if (isUserLoading || !user || isLoadingSubscriptions) {
    return (
      <div className="flex h-screen w-full flex-col">
        <header className="sticky top-0 z-30 flex h-16 items-center gap-4 border-b bg-background px-4 md:px-6">
          <Skeleton className="h-6 w-32" />
          <div className="ml-auto">
            <Skeleton className="h-10 w-10 rounded-full" />
          </div>
        </header>
        <main className="flex-1 space-y-8 p-4 md:p-8">
          <Skeleton className="h-8 w-64" />
          <div className="grid gap-8 lg:grid-cols-3">
            <div className="lg:col-span-2 space-y-8">
              <Skeleton className="h-8 w-48 mb-4" />
              <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-2">
                {[...Array(2)].map((_, i) => (
                  <Skeleton key={i} className="h-40 rounded-lg" />
                ))}
              </div>
            </div>
            <div className="space-y-8">
              <Skeleton className="h-48 rounded-lg" />
              <Skeleton className="h-64 rounded-lg" />
            </div>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen w-full flex-col">
      <Header />
      <main className="flex-1 space-y-8 p-4 md:p-8">
        <h1 className="text-3xl font-bold tracking-tight font-headline">
          Welcome, {user.email?.split('@')[0] || 'User'}
        </h1>

        <div className="grid gap-8 lg:grid-cols-3">
          <div className="lg:col-span-2 space-y-8">
            <div>
              <h2 className="text-2xl font-semibold tracking-tight font-headline mb-4">Your Stocks</h2>
              <StockGrid subscriptions={subscriptions} removeSubscription={removeSubscription} isLoading={isLoadingSubscriptions}/>
            </div>
          </div>
          <div className="space-y-8">
            <Card>
              <CardHeader>
                <CardTitle>Manage Subscriptions</CardTitle>
                <CardDescription>Add stocks to your dashboard.</CardDescription>
              </CardHeader>
              <CardContent>
                <SubscriptionManager subscriptions={subscriptions} addSubscription={addSubscription} isLoading={isLoadingSubscriptions} />
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>AI Investment Analyst</CardTitle>
                <CardDescription>Get AI-powered analysis for your portfolio.</CardDescription>
              </CardHeader>
              <CardContent>
                <InvestmentAnalystTool />
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}
