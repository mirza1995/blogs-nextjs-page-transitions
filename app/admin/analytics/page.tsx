import { Suspense } from 'react';
import Loading from '../loading';
import { AnalyticsReport } from '@/components/features/AnalyticsReport';

export default async function Analytics() {
  return (
    <div>
      <div className="space-y-6">
        <h1 className="text-3xl font-bold tracking-tight">Analytics</h1>
        <p className="text-muted-foreground">Overview of your analytics</p>
      </div>

      <Suspense fallback={<Loading />}>
        <AnalyticsReport />
      </Suspense>
    </div>
  );
}
