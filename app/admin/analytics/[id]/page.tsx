import { AnalyticsReport } from '@/components/features/AnalyticsReport';
import { Loading } from '@/components/ui/loading';
import { Suspense } from 'react';

export default async function AnalyticsReportPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const { id } = await params;
  const { reportId } = await searchParams;
  return (
    <div>
      <div className="space-y-6">
        <h1 className="text-3xl font-bold tracking-tight">Analytics</h1>
        <p className="text-muted-foreground">Overview of your analytics</p>
      </div>

      <div>
        Analytics Report {id} - {reportId || 'No report ID'}
      </div>

      <Suspense fallback={<Loading />}>
        <AnalyticsReport />
      </Suspense>
    </div>
  );
}
