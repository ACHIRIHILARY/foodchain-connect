import { Leaf } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function Logo({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-center gap-2", className)}>
      <Leaf className="h-6 w-6 text-primary-foreground fill-primary" />
      <span className="text-lg font-semibold tracking-tight font-headline">FoodChain Connect</span>
    </div>
  );
}
