import dynamic from 'next/dynamic';

const GameWrapper = dynamic(() => import('@/components/GameWrapper'), {
  ssr: false,
  loading: () => (
    <div
      style={{
        width: '100vw',
        height: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: '#06080f',
        color: '#334466',
        fontFamily: 'monospace',
        fontSize: '14px',
        letterSpacing: '0.15em',
      }}
    >
      INITIALIZING NULLZONE...
    </div>
  ),
});

export default function GamePage() {
  return (
    <div style={{ width: '100vw', height: '100vh', background: '#06080f' }}>
      <GameWrapper />
    </div>
  );
}
