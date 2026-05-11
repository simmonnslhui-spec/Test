import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'NULLZONE',
  description: 'Dark sci-fi survival extraction game. Scavenge. Extract. Survive.',
};

export default function GameLayout({ children }: { children: React.ReactNode }) {
  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 9999,
        background: '#06080f',
        overflow: 'hidden',
      }}
    >
      {children}
    </div>
  );
}
