'use client';

import { useEffect, useRef } from 'react';

export default function GameWrapper() {
  const containerRef = useRef<HTMLDivElement>(null);
  const gameRef = useRef<unknown>(null);

  useEffect(() => {
    if (!containerRef.current || gameRef.current) return;
    let mounted = true;

    const init = async () => {
      const Phaser = (await import('phaser')).default;
      const { BootScene } = await import('@/game/scenes/BootScene');
      const { BaseScene } = await import('@/game/scenes/BaseScene');
      const { SectorScene } = await import('@/game/scenes/SectorScene');
      const { UIScene } = await import('@/game/scenes/UIScene');

      if (!mounted || !containerRef.current) return;

      const config: Phaser.Types.Core.GameConfig = {
        type: Phaser.AUTO,
        width: 1280,
        height: 720,
        parent: containerRef.current,
        backgroundColor: '#06080f',
        physics: {
          default: 'arcade',
          arcade: { gravity: { x: 0, y: 0 }, debug: false },
        },
        scale: {
          mode: Phaser.Scale.FIT,
          autoCenter: Phaser.Scale.CENTER_BOTH,
        },
        scene: [BootScene, BaseScene, SectorScene, UIScene],
      };

      gameRef.current = new Phaser.Game(config);
    };

    init().catch(console.error);

    return () => {
      mounted = false;
      if (gameRef.current) {
        (gameRef.current as { destroy: (b: boolean) => void }).destroy(true);
        gameRef.current = null;
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      style={{ width: '100%', height: '100%' }}
    />
  );
}
