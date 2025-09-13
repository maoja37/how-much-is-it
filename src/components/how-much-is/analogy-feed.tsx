import type { Analogy } from '@/lib/types';
import AnalogyCard from './analogy-card';
import { Skeleton } from '@/components/ui/skeleton';

interface AnalogyFeedProps {
  analogies: Analogy[];
  isLoading: boolean;
}

function LoadingSkeleton() {
    return (
        <div className="flex flex-col space-y-3">
            <Skeleton className="h-[200px] w-full rounded-xl" />
            <div className="space-y-2">
                <Skeleton className="h-4 w-3/4" />
                <Skeleton className="h-4 w-1/2" />
            </div>
        </div>
    )
}

export default function AnalogyFeed({ analogies, isLoading }: AnalogyFeedProps) {
  return (
    <div className="container mx-auto px-4">
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {isLoading && Array.from({ length: 3 }).map((_, i) => <LoadingSkeleton key={`loader-${i}`} />)}
        {analogies.map((analogy) => (
          <AnalogyCard key={analogy.id} analogy={analogy} />
        ))}
      </div>
    </div>
  );
}
