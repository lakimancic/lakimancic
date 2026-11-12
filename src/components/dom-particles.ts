/**
 * dom-particles.ts
 * A tiny, configurable DOM-based particle background.
 * - Renders real <div> elements (not canvas) so you get full CSS control per particle.
 * - Circles only, but size/density/animation/classes are all configurable.
 * - Pass in 1+ Tailwind class strings; each particle randomly gets one.
 *
 * Usage:
 *   import { createParticles } from './dom-particles.ts';
 *
 *   const instance = createParticles({
 *     container: '#particles',
 *     density: 40,           // particles per 100,000 px^2 of container area
 *     size: { min: 4, max: 10 },
 *     classes: [
 *       'bg-white shadow-[0_0_8px_2px_rgba(255,255,255,0.6)]',
 *       'bg-blue-400 shadow-[0_0_10px_3px_rgba(96,165,250,0.7)]',
 *     ],
 *     animation: {
 *       duration: { min: 12000, max: 24000 },
 *       translate: { min: -60, max: 60 },   // px, applied to x and y independently
 *       scale: { min: 0.8, max: 1.3 },
 *       opacity: { min: 0.3, max: 0.9 },
 *     },
 *   });
 *
 *   // later, if needed:
 *   instance.destroy();
 *   instance.refresh(); // re-randomizes particles with same config
 */

export interface ParticleRange {
  min: number;
  max: number;
}

interface ParticleAnimation {
  duration: ParticleRange;
  translate: ParticleRange;
  scale: ParticleRange;
  opacity: ParticleRange;
  delay: ParticleRange;
}

interface ParticleConfig {
  container: string | HTMLElement;
  count: number | null;
  density: number;
  size: ParticleRange;
  classes: string[];
  classRatios: number[] | null;
  animation: ParticleAnimation;
}

export type ParticleOptions = Partial<Omit<ParticleConfig, 'size' | 'animation'>> & {
  size?: Partial<ParticleRange>;
  animation?: { [Key in keyof ParticleAnimation]?: Partial<ParticleRange> };
};

export interface ParticleInstance {
  destroy(): void;
  refresh(): void;
  readonly container: HTMLElement;
  readonly elements: readonly HTMLDivElement[];
}

const DEFAULTS: ParticleConfig = {
  container: '#particles',
  count: null, // if set, overrides density-based calculation
  density: 30, // particles per 100,000px^2 (~316x316 area) when count is not set
  size: { min: 3, max: 8 }, // px
  classes: ['bg-white'], // one or more tailwind class strings, chosen randomly per particle
  classRatios: null, // optional weights matching `classes`, e.g. [0.7, 0.3]. Defaults to equal chance.
  animation: {
    duration: { min: 10000, max: 20000 }, // ms per loop
    translate: { min: -80, max: 80 }, // px drift range on each axis
    scale: { min: 0.85, max: 1.25 }, // scale range during animation
    opacity: { min: 0.3, max: 0.8 }, // static per-particle opacity (randomized once)
    delay: { min: 0, max: 5000 }, // stagger start so they don't pulse in sync
  },
};

function rand(min: number, max: number) {
  return Math.random() * (max - min) + min;
}

function pickWeightedIndex(weights: number[]) {
  const total = weights.reduce((a, b) => a + b, 0);
  let r = Math.random() * total;
  for (let i = 0; i < weights.length; i++) {
    if (r < weights[i]) return i;
    r -= weights[i];
  }
  return weights.length - 1;
}

function mergeConfig(userConfig: ParticleOptions): ParticleConfig {
  const cfg = {
    ...DEFAULTS,
    ...userConfig,
    size: { ...DEFAULTS.size, ...userConfig.size },
    animation: {
      ...DEFAULTS.animation,
      ...userConfig.animation,
      duration: { ...DEFAULTS.animation.duration, ...userConfig.animation?.duration },
      translate: { ...DEFAULTS.animation.translate, ...userConfig.animation?.translate },
      scale: { ...DEFAULTS.animation.scale, ...userConfig.animation?.scale },
      opacity: { ...DEFAULTS.animation.opacity, ...userConfig.animation?.opacity },
      delay: { ...DEFAULTS.animation.delay, ...userConfig.animation?.delay },
    },
  };
  return cfg;
}

function resolveContainer(container: string | HTMLElement): HTMLElement {
  if (typeof container === 'string') {
    const el = document.querySelector<HTMLElement>(container);
    if (!el) throw new Error(`dom-particles: container "${container}" not found`);
    return el;
  }
  if (container instanceof HTMLElement) return container;
  throw new Error('dom-particles: container must be a selector string or an HTMLElement');
}

function pickClass(classes: string[], weights: number[] | null) {
  if (classes.length === 1) return classes[0];
  const index = weights ? pickWeightedIndex(weights) : Math.floor(Math.random() * classes.length);
  return classes[index];
}

function createParticleElement(cfg: ParticleConfig) {
  const el = document.createElement('div');

  // Base styles that make it behave like a particle; layout/visuals (color, shadow)
  // come from the user-supplied Tailwind classes.
  el.style.position = 'absolute';
  el.style.borderRadius = '9999px';
  el.style.pointerEvents = 'none';
  el.style.willChange = 'transform, opacity';

  const size = rand(cfg.size.min, cfg.size.max);
  el.style.width = `${size}px`;
  el.style.height = `${size}px`;
  el.style.left = `${rand(0, 100)}%`;
  el.style.top = `${rand(0, 100)}%`;
  el.style.opacity = String(rand(cfg.animation.opacity.min, cfg.animation.opacity.max));

  const chosenClass = pickClass(cfg.classes, cfg.classRatios);
  if (chosenClass) {
    chosenClass.split(' ').filter(Boolean).forEach((c) => el.classList.add(c));
  }

  return el;
}

function animateParticle(el: HTMLDivElement, cfg: ParticleConfig) {
  const duration = rand(cfg.animation.duration.min, cfg.animation.duration.max);
  const delay = rand(cfg.animation.delay.min, cfg.animation.delay.max);

  const x1 = rand(cfg.animation.translate.min, cfg.animation.translate.max);
  const y1 = rand(cfg.animation.translate.min, cfg.animation.translate.max);
  const x2 = rand(cfg.animation.translate.min, cfg.animation.translate.max);
  const y2 = rand(cfg.animation.translate.min, cfg.animation.translate.max);

  const s1 = rand(cfg.animation.scale.min, cfg.animation.scale.max);
  const s2 = rand(cfg.animation.scale.min, cfg.animation.scale.max);

  return el.animate(
    [
      { transform: 'translate(0px, 0px) scale(1)' },
      { transform: `translate(${x1}px, ${y1}px) scale(${s1})` },
      { transform: `translate(${x2}px, ${y2}px) scale(${s2})` },
      { transform: 'translate(0px, 0px) scale(1)' },
    ],
    {
      duration,
      delay,
      iterations: Infinity,
      easing: 'ease-in-out',
    }
  );
}

export function createParticles(userConfig: ParticleOptions = {}): ParticleInstance {
  const cfg = mergeConfig(userConfig);
  const container = resolveContainer(cfg.container);

  // Ensure the container can host absolutely-positioned children.
  const computedPosition = getComputedStyle(container).position;
  if (computedPosition === 'static') {
    container.style.position = 'relative';
  }
  container.style.overflow = container.style.overflow || 'hidden';

  let elements: HTMLDivElement[] = [];
  let animations: Animation[] = [];

  function computeCount() {
    if (cfg.count != null) return cfg.count;
    const area = container.clientWidth * container.clientHeight;
    return Math.max(1, Math.round((area / 100000) * cfg.density));
  }

  function build() {
    const count = computeCount();
    for (let i = 0; i < count; i++) {
      const el = createParticleElement(cfg);
      container.appendChild(el);
      elements.push(el);
      animations.push(animateParticle(el, cfg));
    }
  }

  function clear() {
    animations.forEach((a) => a.cancel());
    elements.forEach((el) => el.remove());
    elements = [];
    animations = [];
  }

  build();

  return {
    /** Remove all particles and stop animations. */
    destroy() {
      clear();
    },
    /** Clear and rebuild particles with the same config (re-randomizes everything). */
    refresh() {
      clear();
      build();
    },
    /** The container element, in case you need direct access. */
    container,
    /** Current live particle elements. */
    get elements() {
      return elements;
    },
  };
}
