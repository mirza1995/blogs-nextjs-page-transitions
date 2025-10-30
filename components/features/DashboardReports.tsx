import { Card } from '../ui/card';
import { getReports } from '@/actions/dashboard';

export async function DashboardReports() {
  const data = await getReports();

  return (
    <div className="mt-4 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {data.map(report => (
        <Card
          key={report.id}
          title={report.title}
          description={report.description}
        />
      ))}
    </div>
  );
}
