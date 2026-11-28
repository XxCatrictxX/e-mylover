import type { ReactNode } from 'react';

interface BottomBarProps {
  children: ReactNode;
}

export function BottomBar({ children }: BottomBarProps) {
  return <div className="fixed inset-x-0 bottom-0 border-t border-line bg-surface px-gutter pb-safe"><div className="mx-auto flex gap-2 py-3">{children}</div></div>;
}
