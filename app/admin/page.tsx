import { DashboardReports } from '@/components/features/DashboardReports';
import { Suspense } from 'react';
import Loading from './loading';

export default async function Admin() {
  return (
    <div>
      <div className="space-y-6">
        <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
        <p className="text-muted-foreground">
          Overview of your reports and analytics
        </p>
      </div>

      <Suspense fallback={<Loading />}>
        <DashboardReports />
      </Suspense>
    </div>
  );
}
