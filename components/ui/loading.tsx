import { Spinner } from './spinner';

export function Loading() {
  return (
    <div className="mx-auto mt-4">
      <Spinner size="lg" />
    </div>
  );
}
