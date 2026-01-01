import Head from 'next/head';
import CanvasScene from '@/components/scene/CanvasScene';
import CharacterSwitcher from '@/components/ui/CharacterSwitcher';

export default function Home() {
  return (
    <>
      <Head>
        <title>Iron Man Interactive Display</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#ffffff" />
        <meta name="description" content="Cinematic interactive 3D Iron Man display with realistic armor reflections, atmospheric parallax, and auto-rotating hero showcase." />
        {/* Preload critical assets if needed */}
        {/* <link rel="preload" href="/models/ironman_mk50.glb" as="fetch" crossOrigin="anonymous" /> */}
      </Head>
      <main style={{ width: '100vw', height: '100vh', position: 'relative', overflow: 'hidden', background: 'white' }}>
        <div className="ironman-text">IRON MAN</div>

        {/* Audio Toggle */}
        <button
          style={{ position: 'absolute', bottom: 30, right: 30, zIndex: 10, padding: '10px 20px', background: 'none', border: '1px solid black', borderRadius: '20px', font: 'inherit', cursor: 'pointer', opacity: 0.7 }}
          onClick={async (e) => {
            const { enableAudio } = await import('@/components/scene/IronManModel');
            await enableAudio();
            e.currentTarget.style.display = 'none';
          }}
        >
          ENABLE AUDIO REACTIVITY
        </button>

        <CharacterSwitcher />

        <CanvasScene />
      </main>
    </>
  );
}
