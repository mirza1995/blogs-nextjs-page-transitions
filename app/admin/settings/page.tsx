import { getSettings } from '@/actions/settings';
import { Card } from '@/components/ui/card';

export default async function Settings() {
  const data = await getSettings();
  return (
    <div>
      <div className="space-y-6">
        <h1 className="text-3xl font-bold tracking-tight">Settings</h1>
        <p className="text-muted-foreground">Overview of your settings</p>
      </div>

      <div className="mt-4 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {data.map(report => (
          <Card
            key={report.id}
            title={report.title}
            description={report.description}
          />
        ))}
      </div>
    </div>
  );
}
