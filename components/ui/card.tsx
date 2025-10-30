export function Card({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <div className="bg-card text-card-foreground rounded-lg border shadow-sm transition-shadow duration-200 hover:shadow-md">
      <div className="p-6">
        <div className="flex items-center justify-between space-y-0 pb-2">
          <h3 className="text-lg leading-none font-semibold tracking-tight">
            {title}
          </h3>
          <div className="bg-primary h-2 w-2 rounded-full"></div>
        </div>
        <div className="pt-2">
          <p className="text-muted-foreground text-sm">{description}</p>
        </div>
      </div>
    </div>
  );
}
