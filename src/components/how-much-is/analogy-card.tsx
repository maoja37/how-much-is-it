import Image from 'next/image';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import type { Analogy } from '@/lib/types';

interface AnalogyCardProps {
  analogy: Analogy;
}

export default function AnalogyCard({ analogy }: AnalogyCardProps) {
  return (
    <Card className="flex flex-col overflow-hidden transition-shadow hover:shadow-lg">
      {analogy.image && (
        <div className="aspect-video relative overflow-hidden">
          <Image
            src={analogy.image.src}
            alt={analogy.title}
            fill
            className="object-cover"
            data-ai-hint={analogy.image.hint}
          />
        </div>
      )}
      <CardHeader>
        <CardTitle className="font-headline text-xl">{analogy.title}</CardTitle>
        <CardDescription>{analogy.narrative}</CardDescription>
      </CardHeader>
      <CardContent className="flex-grow"></CardContent>
      <CardFooter className="flex justify-between items-center text-xs text-muted-foreground">
        <span>Source: {analogy.source}</span>
        <span className="font-semibold py-1 px-2.5 bg-secondary text-secondary-foreground rounded-full">{analogy.category}</span>
      </CardFooter>
    </Card>
  );
}
