import { useEffect } from 'react';
import { projects } from '../data/siteContent';
import { StripCarousel3D } from '../components/StripCarousel3D';

export function HomePage() {
  useEffect(() => {
    document.title = 'Portfolio — Atrangi';
  }, []);

  return (
    <main className="w-full h-[100dvh] overflow-hidden">
      <StripCarousel3D projects={projects} />
    </main>
  );
}
