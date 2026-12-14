import { useEffect, useRef } from 'react';
import { signatureCursorProfiles, type SignatureCursorProfile } from './signatureCursorProfiles';
import { clamp, paintTrail, trailLifetime, type Point, type TrailPoint } from './signatureCursorPlasma';

const supportedPointer = '(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference) and (forced-colors: none)';
const nativeTargets = 'input, textarea, select, option, iframe, [contenteditable]:not([contenteditable="false"]), [role="textbox"], :disabled, [aria-disabled="true"], [draggable="true"], [data-signature-cursor-native]';
const buttons = 'button, [role="button"], summary, .studio-button, .primary-link, .secondary-link';
const links = 'a[href], [role="link"]';
const targetAttribute = 'data-signature-cursor-target';

function move(node: HTMLElement, x: number, y: number, centered = false) {
  node.style.transform = `translate3d(${x}px, ${y}px, 0)${centered ? ' translate(-50%, -50%)' : ''}`;
}

function isOverText(element: Element, { x, y }: Point) {
  if (!Array.from(element.childNodes).some((node) => node.nodeType === Node.TEXT_NODE && node.textContent?.trim())) return false;
  const caret = document.caretPositionFromPoint?.(x, y);
  const legacyCaret = caret ? null : document.caretRangeFromPoint?.(x, y);
  const text = caret?.offsetNode ?? legacyCaret?.startContainer;
  if (!text || text.nodeType !== Node.TEXT_NODE || text.parentElement !== element) return false;

  const range = document.createRange();
  const offset = caret?.offset ?? legacyCaret?.startOffset ?? 0;
  range.setStart(text, Math.max(0, offset - 1));
  range.setEnd(text, Math.min(text.textContent?.length ?? 0, offset + 1));
  return Array.from(range.getClientRects()).some((rect) => rect.width > 0 && x >= rect.left && x <= rect.right && y >= rect.top && y <= rect.bottom);
}

function attachCursor(overlay: HTMLDivElement, profile: SignatureCursorProfile) {
  const scope = overlay.parentElement;
  const canvas = overlay.querySelector('canvas');
  const core = overlay.querySelector<HTMLSpanElement>('.signature-cursor__core');
  const spotlight = overlay.querySelector<HTMLSpanElement>('.signature-cursor__spotlight');
  const light = spotlight?.querySelector('span');
  const context = canvas?.getContext('2d');
  if (!scope || !canvas || !context || !core || !spotlight || !light) return;

  const lifetime = new AbortController();
  const events = { passive: true, capture: true, signal: lifetime.signal };
  const glow = clamp(profile.glowIntensity, 0, 1);
  const plasma = clamp(profile.plasmaIntensity, 0, 1);
  const maxTrail = clamp(profile.maxTrailLength, 0, 160);
  const sampleLimit = Math.round(clamp(profile.trailSamples, 2, 36));
  const lightIntensity = clamp(profile.spotlightIntensity, 0, .18);
  const tile = Math.ceil(2 * (maxTrail + 32));
  canvas.style.width = `${tile}px`;
  canvas.style.height = `${tile}px`;
  overlay.style.setProperty('--signature-core', `${clamp(profile.cursorSize, 3, 10)}px`);
  overlay.style.setProperty('--signature-glow', String(glow));
  spotlight.style.setProperty('--signature-spotlight', String(lightIntensity));

  let pointer: Point | undefined;
  let tracking: Element | undefined;
  let candidate: Element | undefined;
  let nativeCursor = 'auto';
  let hero: Element | null = null;
  let dragging = false;
  let pressedAt: Point | undefined;
  let frame = 0;
  let layoutPending = false;
  let strength = 0;
  let previousMotion: TrailPoint | undefined;
  const samples: TrailPoint[] = [];

  function cancelFrame() {
    if (frame) window.cancelAnimationFrame(frame);
    frame = 0;
  }

  function clearCursor() {
    tracking?.removeAttribute(targetAttribute);
    tracking = undefined;
    previousMotion = undefined;
    samples.length = 0;
    strength = 0;
    canvas!.hidden = true;
    delete overlay.dataset.active;
    delete overlay.dataset.intent;
    delete overlay.dataset.pressed;
    cancelFrame();
  }

  function reset() {
    clearCursor();
    overlay.hidden = true;
    spotlight!.removeAttribute('data-visible');
    pointer = undefined;
    candidate = undefined;
    hero = null;
    layoutPending = false;
    pressedAt = undefined;
  }

  function dispose() {
    lifetime.abort();
    reset();
    dragging = false;
    canvas!.width = 1;
    canvas!.height = 1;
  }

  function guard<T extends Event>(listener: (event: T) => void) {
    return (event: T) => {
      try {
        listener(event);
      } catch {
        dispose();
      }
    };
  }

  function updateSpotlight(target: Element, point: Point, refresh: boolean) {
    if (!lightIntensity) return;
    const nextHero = target.closest('.studio-hero, .hero');
    if (nextHero !== hero || refresh) {
      hero = nextHero;
      if (hero) {
        const bounds = hero.getBoundingClientRect();
        spotlight!.style.clipPath = `inset(${Math.max(0, bounds.top)}px ${Math.max(0, innerWidth - bounds.right)}px ${Math.max(0, innerHeight - bounds.bottom)}px ${Math.max(0, bounds.left)}px)`;
      }
      spotlight!.toggleAttribute('data-visible', !!hero);
    }
    if (hero) move(light!, point.x, point.y, true);
  }

  function updateTarget(target: Element | null, point: Point, refresh = false) {
    if (!target || !scope!.contains(target)) {
      reset();
      return;
    }
    if (refresh || target !== candidate) {
      tracking?.removeAttribute(targetAttribute);
      candidate = target;
      nativeCursor = getComputedStyle(target).cursor;
    }
    const button = target.closest(buttons);
    const link = target.closest(links);
    const usesNativeCursor = target.closest(nativeTargets)
      || !['auto', 'default', 'pointer'].includes(nativeCursor)
      || (!button && !link && nativeCursor === 'auto' && isOverText(target, point));

    overlay.hidden = false;
    updateSpotlight(target, point, refresh);
    if (usesNativeCursor) {
      clearCursor();
      return;
    }

    if (!target.hasAttribute(targetAttribute)) target.setAttribute(targetAttribute, '');
    tracking = target;
    const intent = button ? 'button' : link ? 'link' : target.closest('.studio-project, .directory-card') ? 'card' : 'default';
    if (overlay.dataset.intent !== intent) overlay.dataset.intent = intent;
    if (!overlay.hasAttribute('data-active')) overlay.setAttribute('data-active', '');
    move(core!, point.x, point.y, true);
  }

  function recordMotion(point: Point, time: number) {
    const sample = { ...point, time };
    const previous = previousMotion;
    if (previous) {
      const distance = Math.hypot(point.x - previous.x, point.y - previous.y);
      if (!distance) return;
      const elapsed = time - previous.time;
      const speed = clamp((distance / clamp(elapsed, 5, 65) - .17) / 1.85, 0, 1) ** .68;
      strength = Math.max(speed, strength * Math.exp(-elapsed / 36));
      if (!samples.length || elapsed >= 65) {
        samples.length = 0;
        samples.push({ ...previous, time: time - Math.min(elapsed, 40) });
      }
    }
    samples.push(sample);
    if (samples.length > sampleLimit) samples.shift();
    previousMotion = sample;
  }

  function render(time: number) {
    frame = 0;
    if (document.hidden || lifetime.signal.aborted) {
      reset();
      return;
    }
    try {
      if (layoutPending && pointer) {
        layoutPending = false;
        updateTarget(document.elementFromPoint(pointer.x, pointer.y), pointer, true);
      }
      if (!pointer || !tracking) return;

      const freshness = previousMotion ? clamp(1 - (time - previousMotion.time) / trailLifetime, 0, 1) : 0;
      const power = strength * freshness ** 1.55 * plasma;
      if (power > .012 && maxTrail > 0 && samples.length > 1) {
        const ratio = clamp(window.devicePixelRatio || 1, 1, 2.5);
        const pixels = Math.ceil(tile * ratio);
        if (canvas!.width !== pixels) {
          canvas!.width = pixels;
          canvas!.height = pixels;
        }
        const x = Math.round(pointer.x - tile / 2);
        const y = Math.round(pointer.y - tile / 2);
        move(canvas!, x, y);
        canvas!.hidden = false;
        context!.setTransform(1, 0, 0, 1, 0, 0);
        context!.clearRect(0, 0, pixels, pixels);
        context!.setTransform(ratio, 0, 0, ratio, -x * ratio, -y * ratio);
        const length = maxTrail * strength ** .8 * freshness ** .62;
        paintTrail(context!, samples, length, power, time);
        schedule();
      } else {
        canvas!.hidden = true;
      }
    } catch {
      dispose();
    }
  }

  function schedule() {
    if (!frame) frame = requestAnimationFrame(render);
  }

  function onPointerMove(event: PointerEvent) {
    if (event.pointerType !== 'mouse' || dragging || document.hidden || (event.buttons && !pressedAt)) {
      reset();
      return;
    }
    if (pressedAt && event.buttons && Math.hypot(event.clientX - pressedAt.x, event.clientY - pressedAt.y) > 2) {
      reset();
      return;
    }
    pointer = { x: event.clientX, y: event.clientY };
    updateTarget(event.target instanceof Element ? event.target : null, pointer);
    if (tracking && pointer) {
      recordMotion(pointer, performance.now());
      if (samples.length > 1 && maxTrail > 0 && strength * plasma > .012) schedule();
    }
  }

  function onPointerDown(event: PointerEvent) {
    if (event.pointerType !== 'mouse' || event.button !== 0 || !tracking || !pointer) {
      reset();
      return;
    }
    pressedAt = { x: event.clientX, y: event.clientY };
    overlay.dataset.pressed = '';
  }

  function onLayout() {
    if (!pointer) return;
    layoutPending = true;
    schedule();
  }

  try {
    document.addEventListener('pointermove', guard(onPointerMove), events);
    document.addEventListener('pointerdown', guard(onPointerDown), events);
    document.addEventListener('pointerup', () => {
      pressedAt = undefined;
      delete overlay.dataset.pressed;
    }, events);
    document.addEventListener('pointerout', (event) => { if (!event.relatedTarget) reset(); }, events);
    document.addEventListener('pointercancel', reset, events);
    document.addEventListener('gotpointercapture', reset, events);
    document.addEventListener('dragstart', () => { dragging = true; reset(); }, events);
    document.addEventListener('dragend', () => { dragging = false; reset(); }, events);
    document.addEventListener('contextmenu', reset, events);
    document.addEventListener('keydown', reset, events);
    document.addEventListener('scroll', guard(onLayout), events);
    document.addEventListener('visibilitychange', reset, events);
    window.addEventListener('blur', () => { dragging = false; reset(); }, events);
    window.addEventListener('pagehide', reset, events);
    window.addEventListener('resize', guard(onLayout), events);
    canvas.addEventListener('contextlost', dispose, events);
  } catch {
    dispose();
    return;
  }
  return dispose;
}

export function SignatureCursor({ profile = signatureCursorProfiles.studio }: { profile?: SignatureCursorProfile }) {
  const overlay = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = overlay.current;
    if (!element || !profile.enabled || !('PointerEvent' in window) || !window.matchMedia || !window.requestAnimationFrame) return;
    if (!document.caretPositionFromPoint && !document.caretRangeFromPoint) return;
    const media = window.matchMedia(supportedPointer);
    if (!media.addEventListener) return;
    let dispose: (() => void) | undefined;
    const sync = () => {
      dispose?.();
      dispose = undefined;
      if (!media.matches) return;
      try {
        dispose = attachCursor(element, profile);
      } catch {
        element.hidden = true;
      }
    };
    media.addEventListener('change', sync);
    sync();
    return () => {
      media.removeEventListener('change', sync);
      dispose?.();
    };
  }, [profile]);

  return (
    <div className="signature-cursor" aria-hidden="true" hidden ref={overlay}>
      <span className="signature-cursor__spotlight"><span /></span>
      <canvas className="signature-cursor__ink" width={1} height={1} hidden />
      <span className="signature-cursor__core" />
    </div>
  );
}
