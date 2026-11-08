import React, {
  useEffect,
  useRef,
  useState,
  useCallback,
  forwardRef,
  useImperativeHandle,
} from 'react';
import { MousePointer2, Sparkles, RefreshCw } from 'lucide-react';
import { cn } from '../utils/cn';

// Curated aesthetic palettes tuned to Intzar's portfolio and cyber aesthetics
export const PRESET_PALETTES = [
  {
    id: 'cyber',
    name: 'Cyber Cyan & Purple',
    tubes: ['#00f2fe', '#38bdf8', '#a855f7'],
    lights: ['#00f2fe', '#a855f7', '#6366f1', '#ec4899'],
  },
  {
    id: 'synthwave',
    name: 'Neon Synthwave',
    tubes: ['#f967fb', '#ff007f', '#6958d5'],
    lights: ['#ff008a', '#fe8a2e', '#83f36e', '#60aed5'],
  },
  {
    id: 'matrix',
    name: 'Matrix Emerald',
    tubes: ['#10b981', '#059669', '#34d399'],
    lights: ['#34d399', '#10b981', '#00f2fe', '#047857'],
  },
  {
    id: 'aurora',
    name: 'Cosmic Aurora',
    tubes: ['#00f2fe', '#a855f7', '#ec4899'],
    lights: ['#a855f7', '#00f2fe', '#f43f5e', '#3b82f6'],
  },
  {
    id: 'sunset',
    name: 'Electric Sunset',
    tubes: ['#ff4d4d', '#f59e0b', '#ec4899'],
    lights: ['#f43f5e', '#fbbf24', '#8b5cf6', '#06b6d4'],
  },
];

// Helper to generate a completely randomized neon hex color
export const getRandomHex = () =>
  '#' + Math.floor(Math.random() * 16777215).toString(16).padStart(6, '0');

export const generateRandomPalette = () => ({
  id: 'random',
  name: 'Random Neon',
  tubes: [getRandomHex(), getRandomHex(), getRandomHex()],
  lights: [getRandomHex(), getRandomHex(), getRandomHex(), getRandomHex()],
});

const TubesBackground = forwardRef(function TubesBackground(
  {
    children,
    className,
    enableClickInteraction = true,
    defaultPaletteIndex = 0,
    tubeCount = 16,
    showHint = false,
    hintText = 'Move cursor to guide 3D tubes • Click anywhere to randomize colors',
    onPaletteChange,
  },
  ref
) {
  const canvasRef = useRef(null);
  const containerRef = useRef(null);
  const tubesAppRef = useRef(null);
  const [isLoaded, setIsLoaded] = useState(false);
  const [currentPaletteIndex, setCurrentPaletteIndex] = useState(defaultPaletteIndex);
  const [activePaletteName, setActivePaletteName] = useState(
    PRESET_PALETTES[defaultPaletteIndex]?.name || 'Cyber Cyan & Purple'
  );

  // Set colors dynamically on the 3D tubes and lights
  const applyPalette = useCallback(
    (palette) => {
      if (!tubesAppRef.current || !tubesAppRef.current.tubes) return;
      try {
        tubesAppRef.current.tubes.setColors(palette.tubes);
        tubesAppRef.current.tubes.setLightsColors(palette.lights);
        setActivePaletteName(palette.name);
        if (onPaletteChange) {
          onPaletteChange(palette);
        }
      } catch (e) {
        console.warn('Failed to update tube colors:', e);
      }
    },
    [onPaletteChange]
  );

  const cycleNextPalette = useCallback(() => {
    setCurrentPaletteIndex((prevIndex) => {
      const nextIndex = (prevIndex + 1) % (PRESET_PALETTES.length + 1);
      let nextPalette;
      if (nextIndex < PRESET_PALETTES.length) {
        nextPalette = PRESET_PALETTES[nextIndex];
      } else {
        nextPalette = generateRandomPalette();
      }
      applyPalette(nextPalette);
      return nextIndex;
    });
  }, [applyPalette]);

  const applyPaletteByIndex = useCallback(
    (index) => {
      if (index >= 0 && index < PRESET_PALETTES.length) {
        setCurrentPaletteIndex(index);
        applyPalette(PRESET_PALETTES[index]);
      }
    },
    [applyPalette]
  );

  const randomizePalette = useCallback(() => {
    const randomPal = generateRandomPalette();
    setCurrentPaletteIndex(PRESET_PALETTES.length);
    applyPalette(randomPal);
  }, [applyPalette]);

  // Expose imperative API to parent via ref
  useImperativeHandle(
    ref,
    () => ({
      nextPalette: cycleNextPalette,
      setPaletteByIndex: applyPaletteByIndex,
      randomize: randomizePalette,
      palettes: PRESET_PALETTES,
      activePaletteName,
      isLoaded,
    }),
    [cycleNextPalette, applyPaletteByIndex, randomizePalette, activePaletteName, isLoaded]
  );

  // Initialize Tubes 3D Cursor effect
  useEffect(() => {
    let mounted = true;
    let cleanup = null;

    const initTubes = async () => {
      if (!canvasRef.current) return;

      try {
        // Use browser native dynamic import via new Function so Vite/Rollup doesn't try to bundle it statically
        const dynamicImport = new Function('url', 'return import(url)');
        let module;

        try {
          // Priority 1: High-speed local bundled build in public/ (offline capable, instant)
          module = await dynamicImport('/libs/tubes1.min.js');
        } catch (localErr) {
          // Priority 2: Fallback to official CDN
          module = await dynamicImport(
            'https://cdn.jsdelivr.net/npm/threejs-components@0.0.19/build/cursors/tubes1.min.js'
          );
        }

        const TubesCursor = module.default;
        if (!mounted || !canvasRef.current) return;

        const initialPalette = PRESET_PALETTES[defaultPaletteIndex] || PRESET_PALETTES[0];

        // Initialize with optimized parameters matching the cyber dark aesthetic
        const app = TubesCursor(canvasRef.current, {
          tubes: {
            count: tubeCount,
            colors: initialPalette.tubes,
            minRadius: 0.005,
            maxRadius: 0.045,
            minTubularSegments: 32,
            maxTubularSegments: 128,
            material: {
              metalness: 0.95,
              roughness: 0.2,
            },
            lights: {
              intensity: 220,
              colors: initialPalette.lights,
            },
            lerp: 0.5,
            noise: 0.04,
          },
        });

        tubesAppRef.current = app;
        setIsLoaded(true);

        const handleResize = () => {
          // Inner renderer handles resize listener
        };

        window.addEventListener('resize', handleResize);

        cleanup = () => {
          window.removeEventListener('resize', handleResize);
          if (app && typeof app.dispose === 'function') {
            try {
              app.dispose();
            } catch (err) {
              // Ignore cleanup issues during unmount
            }
          }
        };
      } catch (error) {
        console.warn('Unable to load 3D TubesCursor effect:', error);
      }
    };

    initTubes();

    return () => {
      mounted = false;
      if (cleanup) cleanup();
      tubesAppRef.current = null;
    };
  }, [tubeCount, defaultPaletteIndex]);

  // Click handler on background canvas
  const handleContainerClick = (e) => {
    // If click was on an interactive element, let the element handle it
    const target = e.target;
    if (
      target.closest('a') ||
      target.closest('button') ||
      target.closest('input') ||
      target.closest('.pointer-interactive')
    ) {
      return;
    }

    if (!enableClickInteraction) return;
    cycleNextPalette();
  };

  return (
    <div
      ref={containerRef}
      onClick={handleContainerClick}
      className={cn(
        'relative w-full h-full min-h-[400px] overflow-hidden select-none',
        className
      )}
    >
      {/* 3D WebGL Canvas Layer */}
      <canvas
        ref={canvasRef}
        className={cn(
          'absolute inset-0 w-full h-full block z-0 transition-opacity duration-1000',
          isLoaded ? 'opacity-100' : 'opacity-0'
        )}
        style={{ touchAction: 'none' }}
      />

      {/* Content Overlay Layer */}
      {children && (
        <div className="relative z-10 w-full h-full pointer-events-none [&_a]:pointer-events-auto [&_button]:pointer-events-auto [&_input]:pointer-events-auto [&_textarea]:pointer-events-auto [&_.pointer-interactive]:pointer-events-auto">
          {children}
        </div>
      )}

      {/* Interactive Hint / Status Badge */}
      {showHint && isLoaded && (
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 pointer-events-none">
          <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-dark-900/80 backdrop-blur-md border border-cyan-500/30 text-[11px] font-mono text-cyan-300 shadow-[0_0_20px_rgba(0,242,254,0.25)]">
            <MousePointer2 className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
            <span>{hintText}</span>
            <span className="text-slate-500">|</span>
            <span className="text-purple-300 font-semibold">{activePaletteName}</span>
          </div>
        </div>
      )}
    </div>
  );
});

export default TubesBackground;
