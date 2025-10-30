import { Spinner } from '@/components/ui/spinner';

export default function Loading() {
  return (
    <div className="flex items-center justify-center py-48">
      <div className="flex flex-col items-center space-y-4">
        <Spinner size="lg" />
      </div>
    </div>
  );
}
