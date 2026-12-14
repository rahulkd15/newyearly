import type { ReactNode } from 'react';
import { cn } from '@/utils/cn';

export default function PhoneFrame({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cn('relative rounded-[2.6rem] bg-zinc-900 p-[9px] shadow-[0_40px_90px_-30px_rgba(28,26,36,0.55)] ring-1 ring-black/10', className)}>
      <div className="absolute top-[15px] left-1/2 z-30 h-[18px] w-24 -translate-x-1/2 rounded-full bg-zinc-900" aria-hidden />
      <div className="relative h-full w-full overflow-hidden rounded-[2rem] bg-black">{children}</div>
    </div>
  );
}
