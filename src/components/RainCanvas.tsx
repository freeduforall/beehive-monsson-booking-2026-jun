/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useRef, useState } from 'react';
import { Shuffle, Eye, EyeOff } from 'lucide-react';

interface RainCanvasProps {
  intensity: 'light' | 'moderate' | 'monsoon' | 'none';
  onChangeIntensity: (intensity: 'light' | 'moderate' | 'monsoon' | 'none') => void;
}

export function RainCanvas({ intensity, onChangeIntensity }: RainCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const audioContextRef = useRef<AudioContext | null>(null);
  const rainNoiseNodeRef = useRef<AudioWorkletNode | ScriptProcessorNode | null>(null);
  const gainNodeRef = useRef<GainNode | null>(null);
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [isVisible, setIsVisible] = useState(true);

  // Rain particle state
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationId: number;
    let width = (canvas.width = canvas.parentElement?.clientWidth || window.innerWidth);
    let height = (canvas.height = canvas.parentElement?.clientHeight || window.innerHeight);

    // Dynamic resizing
    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        width = canvas.width = entry.contentRect.width;
        height = canvas.height = entry.contentRect.height;
      }
    });

    if (canvas.parentElement) {
      resizeObserver.observe(canvas.parentElement);
    }

    interface Drop {
      x: number;
      y: number;
      vy: number;
      length: number;
      opacity: number;
      speedModifier: number;
    }

    let drops: Drop[] = [];

    const getTargetCount = () => {
      if (!isVisible) return 0;
      switch (intensity) {
        case 'light':
          return 40;
        case 'moderate':
          return 100;
        case 'monsoon':
          return 250;
        case 'none':
        default:
          return 0;
      }
    };

    const createDrop = (): Drop => {
      const speedModifier = 0.6 + Math.random() * 0.8;
      const baseSpeed = intensity === 'monsoon' ? 18 : intensity === 'moderate' ? 12 : 8;
      return {
        x: Math.random() * width,
        y: Math.random() * -height - 10,
        vy: baseSpeed * speedModifier,
        length: (10 + Math.random() * 15) * speedModifier,
        opacity: (0.15 + Math.random() * 0.3) * (intensity === 'light' ? 0.6 : 1),
        speedModifier,
      };
    };

    const updateDrops = () => {
      const targetCount = getTargetCount();

      // Prune excess drops or populate missing drops
      if (drops.length < targetCount) {
        for (let i = drops.length; i < targetCount; i++) {
          drops.push(createDrop());
        }
      } else if (drops.length > targetCount) {
        drops = drops.slice(0, targetCount);
      }

      for (let i = 0; i < drops.length; i++) {
        const drop = drops[i];
        drop.y += drop.vy;
        
        // Slightly move in x directions to simulate light wind
        drop.x += (intensity === 'monsoon' ? -0.8 : -0.2) * drop.vy * 0.1;

        if (drop.y > height) {
          drops[i] = createDrop();
          drops[i].y = -10;
        }
      }
    };

    const drawDrops = () => {
      ctx.clearRect(0, 0, width, height);

      // Draw subtle fog/mist overlay for more intense monsoon
      if (isVisible && (intensity === 'moderate' || intensity === 'monsoon')) {
        const gradient = ctx.createLinearGradient(0, 0, 0, height);
        const opacity = intensity === 'monsoon' ? 0.08 : 0.04;
        gradient.addColorStop(0, `rgba(186, 201, 189, ${opacity})`);
        gradient.addColorStop(1, `rgba(240, 244, 241, 0)`);
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, width, height);
      }

      ctx.lineWidth = 1.2;
      ctx.lineCap = 'round';

      for (const drop of drops) {
        ctx.strokeStyle = `rgba(110, 145, 120, ${drop.opacity})`;
        ctx.beginPath();
        const windShift = intensity === 'monsoon' ? -3 : -1;
        ctx.moveTo(drop.x, drop.y);
        ctx.lineTo(drop.x + windShift, drop.y + drop.length);
        ctx.stroke();
      }
    };

    const tick = () => {
      updateDrops();
      drawDrops();
      animationId = requestAnimationFrame(tick);
    };

    tick();

    return () => {
      cancelAnimationFrame(animationId);
      resizeObserver.disconnect();
    };
  }, [intensity, isVisible]);

  // Audio rain Synthesizer using Web Audio API (creates pink noise filtered)
  const stopAudio = () => {
    if (rainNoiseNodeRef.current) {
      try {
        rainNoiseNodeRef.current.disconnect();
      } catch (e) {
        // silent
      }
      rainNoiseNodeRef.current = null;
    }
    if (audioContextRef.current) {
      audioContextRef.current.close().catch(() => {});
      audioContextRef.current = null;
    }
    setIsPlayingAudio(false);
  };

  const startAudio = () => {
    try {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioCtx) return;

      const actx = new AudioCtx();
      audioContextRef.current = actx;

      const bufferSize = 2 * actx.sampleRate;
      const noiseBuffer = actx.createBuffer(1, bufferSize, actx.sampleRate);
      const output = noiseBuffer.getChannelData(0);

      // Pink noise-ish synthesis filter constants
      let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
      for (let i = 0; i < bufferSize; i++) {
        const white = Math.random() * 2 - 1;
        b0 = 0.99886 * b0 + white * 0.0555179;
        b1 = 0.99332 * b1 + white * 0.0750759;
        b2 = 0.96900 * b2 + white * 0.1538520;
        b3 = 0.86650 * b3 + white * 0.3104856;
        b4 = 0.55000 * b4 + white * 0.5329522;
        b5 = -0.7616 * b5 - white * 0.0168980;
        output[i] = b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362;
        output[i] *= 0.11; // rescale
        b6 = white * 0.115926;
      }

      const whiteNoise = actx.createBufferSource();
      whiteNoise.buffer = noiseBuffer;
      whiteNoise.loop = true;

      // Bandpass filter to model rainfall
      const filter = actx.createBiquadFilter();
      filter.type = 'lowpass';
      
      // Control cutoff based on intensity
      const cutoffFreq = intensity === 'monsoon' ? 1400 : intensity === 'moderate' ? 1100 : 800;
      filter.frequency.setValueAtTime(cutoffFreq, actx.currentTime);
      
      // Highpass filter for scatter/crackle effect
      const hpFilter = actx.createBiquadFilter();
      hpFilter.type = 'highpass';
      hpFilter.frequency.setValueAtTime(320, actx.currentTime);

      const gain = actx.createGain();
      const volumeLevel = intensity === 'monsoon' ? 0.35 : intensity === 'moderate' ? 0.22 : 0.12;
      gain.gain.setValueAtTime(volumeLevel, actx.currentTime);

      // Connect nodes
      whiteNoise.connect(hpFilter);
      hpFilter.connect(filter);
      filter.connect(gain);
      gain.connect(actx.destination);

      whiteNoise.start(0);

      rainNoiseNodeRef.current = whiteNoise as any;
      gainNodeRef.current = gain;
      setIsPlayingAudio(true);
    } catch (e) {
      console.error('Failed to play rain sound synthesizer:', e);
    }
  };

  // Keep volume/filters in sync with intensity if playing
  useEffect(() => {
    if (isPlayingAudio && gainNodeRef.current && audioContextRef.current) {
      const actx = audioContextRef.current;
      const volumeLevel = intensity === 'monsoon' ? 0.32 : intensity === 'moderate' ? 0.2 : intensity === 'light' ? 0.1 : 0;
      gainNodeRef.current.gain.setValueAtTime(volumeLevel, actx.currentTime);
      if (intensity === 'none') {
        stopAudio();
      }
    }
  }, [intensity, isPlayingAudio]);

  const toggleAudio = () => {
    if (isPlayingAudio) {
      stopAudio();
    } else {
      if (intensity === 'none') {
        onChangeIntensity('moderate');
      }
      // Audio needs a user interaction/event context to start
      startAudio();
    }
  };

  const handleShuffleRainIntensity = () => {
    const intensities: ('light' | 'moderate' | 'monsoon' | 'none')[] = ['light', 'moderate', 'monsoon', 'none'];
    const currentIndex = intensities.indexOf(intensity);
    const nextIndex = (currentIndex + 1) % intensities.length;
    onChangeIntensity(intensities[nextIndex]);
  };

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
      <canvas ref={canvasRef} className="absolute inset-0 block w-full h-full pointer-events-none" />
      
      {/* Immersive Sound & visual Controls (Floating) */}
      <div className="absolute bottom-6 right-6 flex items-center gap-3 pointer-events-auto z-10 bg-white/80 backdrop-blur-md p-2.5 rounded-full border border-emerald-900/10 shadow-lg">
        {/* Visibility Toggle */}
        <button
          onClick={() => setIsVisible(!isVisible)}
          className={`p-2.5 rounded-full transition-all duration-300 pointer-events-auto cursor-pointer ${
            isVisible 
              ? 'bg-emerald-950 text-white hover:bg-emerald-900 shadow-md' 
              : 'bg-stone-100 hover:bg-stone-200 text-stone-600'
          }`}
          title={isVisible ? 'Hide rain animation' : 'Show rain animation'}
          id="btn-toggle-rain-viz"
        >
          {isVisible ? <Eye size={18} /> : <EyeOff size={18} />}
        </button>

        {/* Intensity Cycle Button */}
        <button
          onClick={handleShuffleRainIntensity}
          className="flex items-center gap-1.5 px-3 py-2 bg-emerald-50 hover:bg-emerald-100 text-emerald-900 rounded-full transition-all duration-300 text-xs font-medium cursor-pointer pointer-events-auto"
          id="btn-shake-rain-intensity"
          title="Change Rainfall Intensity"
        >
          <Shuffle size={14} />
          <span className="capitalize font-mono tracking-wider">{intensity}</span>
        </button>
      </div>
    </div>
  );
}
