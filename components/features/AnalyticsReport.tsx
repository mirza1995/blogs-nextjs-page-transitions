import Link from 'next/link';
import { Card } from '../ui/card';
import { getAnalytics } from '@/actions/analytics';
import { Suspense } from 'react';
import { Loading } from '../ui/loading';

export async function AnalyticsReport() {
  return (
    <div>
      <h5 className="mt-3 text-lg font-semibold text-green-500">
        Some additional static content
      </h5>

      <div className="mt-4 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Suspense fallback={<Loading />}>
          <AnalyticsReportList />
        </Suspense>
      </div>
    </div>
  );
}

async function AnalyticsReportList() {
  const data = await getAnalytics();

  return (
    <>
      {data.map(report => (
        <Link
          href={`/admin/analytics/${report.id}?reportId=${report.id}`}
          key={report.id}
        >
          <Card
            key={report.id}
            title={report.title}
            description={report.description}
          />
        </Link>
      ))}
    </>
  );
}
