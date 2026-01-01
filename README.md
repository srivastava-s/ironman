# Iron Man Interactive Display 3D

A cinematic, interactive 3D experience featuring a realistic Iron Man model, built with Next.js, React Three Fiber, and GSAP. This project demonstrates a production-ready, modular architecture suitable for high-end web showcases.

## Features

*   **Cinematic Visuals**: Physically based rendering (PBR), studio HDRI lighting, soft contact shadows, and post-processing effects (Bloom, Vignette, Motion Blur).
*   **Interactive Controls**:
    *   **Auto-Spin**: Idle rotation with hover-boost acceleration.
    *   **Touch Controls**: Long-press to pause, release to resume (Mobile optimized).
    *   **Scroll Zoom**: Camera seamlessly zooms based on page scroll.
    *   **Parallax**: Atmospheric and camera drift effects.
*   **Character Switcher**: Real-time switching between Iron Man armor variants (MK-42, MK-50).
*   **Audio Reactivity**: "Arc Reactor" glow pulsates in sync with microphone audio.
*   **Performance Optimized**:
    *   **GPU Tier Detection**: Automatically adjusts resolution (DPR), shadows, and effects intensity.
    *   **Modular Architecture**: Organized into `scene`, `interaction`, `ui`, and `system` layers.
    *   **Static Export**: Configured for `next export` to Vercel/Netlify.

## Tech Stack

*   **Framework**: Next.js 16+
*   **3D Engine**: Three.js, React Three Fiber (R3F), Drei
*   **Animation**: GSAP (GreenSock)
*   **State Management**: Jotai
*   **Post-Processing**: @react-three/postprocessing
*   **Audio**: Tone.js

## Project Structure

```
src/
 ├─ components/
 │   ├─ scene/          # 3D Objects & Composition (CanvasScene, IronManModel)
 │   ├─ interaction/    # Logic components (ScrollZoom, IntroAnimation)
 │   ├─ ui/             # HTML Overlays (CharacterSwitcher, HologramTag)
 │   └─ system/         # Core logic (PerformanceManager, Preloader)
 ├─ config/             # JSON configuration files (lighting, camera, performance)
 ├─ state/              # Jotai atoms (characterStore)
 ├─ pages/              # Next.js pages
 └─ styles/             # Global & Theme CSS
```

## Getting Started

1.  **Install Dependencies**:
    ```bash
    npm install
    ```

2.  **Run Development Server**:
    ```bash
    npm run dev
    ```

3.  **Build for Production**:
    ```bash
    npm run build
    # Output to /out directory (Static Export)
    ```

## Customization

*   **Models**: Place `.glb` files in `public/models/`. Update `IronManModel.jsx` to reference them.
*   **Configuration**: Tweak sensitivity and presets in `src/config/`.

## License

MIT
