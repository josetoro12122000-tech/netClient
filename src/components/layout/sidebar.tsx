'use client';

import {
  Sidebar,
  SidebarHeader,
} from '@/components/ui/sidebar';
import { cn } from '@/lib/utils';
import { useSidebar } from '@/components/ui/sidebar';

const NetClientLogo = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="h-8 w-8 text-primary"
  >
    <path d="M5 12.55a8 8 0 0 1 14.08 0" />
    <path d="M1.42 9a16 16 0 0 1 21.16 0" />
    <path d="M8.53 16.11a4 4 0 0 1 6.95 0" />
    <line x1="12" x2="12.01" y1="20" y2="20" />
  </svg>
);

export function AppSidebar() {
  const { state } = useSidebar();
  const isCollapsed = state === 'collapsed';

  return (
    <Sidebar>
      <SidebarHeader>
        <div
          className={cn(
            'flex flex-col items-center gap-2 p-4',
            isCollapsed && 'justify-center'
          )}
        >
          <NetClientLogo />
          <h1
            className={cn(
              'text-2xl font-bold transition-opacity duration-200',
              isCollapsed ? 'opacity-0 w-0' : 'opacity-100'
            )}
          >
            NetClient
          </h1>
        </div>
      </SidebarHeader>
    </Sidebar>
  );
}
