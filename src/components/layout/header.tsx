
'use client';

import { Users } from 'lucide-react';
import Link from 'next/link';
import { Button } from '../ui/button';

type HeaderProps = {
  title: string;
  isClientPage?: boolean;
  children?: React.ReactNode;
};

export function Header({ title, isClientPage, children }: HeaderProps) {
  return (
    <header className="sticky top-0 z-10 flex items-center justify-between border-b bg-primary px-4 py-5 text-primary-foreground sm:px-6">
      <div className="flex w-1/3">{isClientPage && children}</div>
      <div className="flex w-1/3 items-center justify-center gap-3">
        <Users className="h-9 w-9" />
        <h1 className="text-center text-xl font-bold uppercase tracking-tight md:text-2xl">
          {title}
        </h1>
      </div>
      <div className="flex w-1/3 items-center justify-end gap-4"></div>
    </header>
  );
}
