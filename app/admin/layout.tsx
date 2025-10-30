import { Sidebar } from '@/components/ui/sidebar';

export default function AdminLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="bg-background min-h-screen">
      <header className="bg-card/80 sticky top-0 z-50 w-full border-b backdrop-blur-sm">
        <div className="flex h-16 items-center px-4">
          <div className="flex items-center space-x-4">
            <h1 className="text-foreground text-xl font-semibold">
              Demo Dashboard
            </h1>
          </div>
        </div>
      </header>

      <div className="flex">
        <Sidebar />

        <main className="flex-1 overflow-auto">
          <div className="container mx-auto p-6">{children}</div>
        </main>
      </div>
    </div>
  );
}
