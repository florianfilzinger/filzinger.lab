import { useId, useState } from 'react';

export function CubeMark() {
  return (
    <svg className="brand-cube" viewBox="0 0 64 64" aria-hidden="true">
      <path className="brand-cube-shell" d="M32 7 54 20v24L32 57 10 44V20L32 7Z" />
      <path className="brand-cube-top" d="M32 7 54 20 32 32 10 20 32 7Z" />
      <path className="brand-cube-left" d="M10 20 32 32v25L10 44V20Z" />
      <path className="brand-cube-right" d="M54 20 32 32v25l22-13V20Z" />
      <path className="brand-cube-lines" d="M32 7v25M10 20l22 12 22-12M32 32v25" />
      <circle className="brand-cube-core" cx="32" cy="32" r="8.4" />
      <circle className="brand-cube-glow" cx="32" cy="32" r="15.5" />
    </svg>
  );
}

export function StudioVisual({ kind, preview = false }: { kind: 'studio' | 'ai' | 'physical'; preview?: boolean }) {
  return (
    <div className={`studio-visual studio-visual--${kind}`} aria-hidden={kind === 'studio' ? undefined : true}>
      {kind === 'studio' ? <OrbitDrawing /> : kind === 'ai' ? <SystemDrawing /> : (
        <img className="studio-visual__cube" src="/studio/makerworld-cube.webp" width="410" height="450" alt="" decoding="async" loading={preview ? 'lazy' : undefined} />
      )}
    </div>
  );
}

function OrbitDrawing() {
  const orbitId = useId();
  const [paused, setPaused] = useState(false);
  return (
    <>
      <div className={paused ? 'studio-orbit__drawing studio-orbit__drawing--paused' : 'studio-orbit__drawing'} aria-hidden="true">
        <svg className="studio-orbit" viewBox="0 0 760 560" fill="none">
          <defs>
            <linearGradient id={orbitId} x1="0" y1="0" x2="1" y2="1">
              <stop stopColor="#80738f" stopOpacity=".22" />
              <stop offset=".46" stopColor="#c5aedf" stopOpacity=".78" />
              <stop offset="1" stopColor="#827294" stopOpacity=".24" />
            </linearGradient>
          </defs>
          <g className="studio-orbit__guides">
            <circle cx="380" cy="280" r="220" strokeDasharray="1 9" />
            <circle cx="380" cy="280" r="119" strokeDasharray="2 7" />
            <path d="M37 280h686M380 48v464" strokeDasharray="4 9" />
            <path d="M145 110h24m-12-12v24m446 0h24m-12-12v24M145 451h24m-12-12v24m446 0h24m-12-12v24" />
          </g>
          <g stroke={`url(#${orbitId})`}>
            <g className="studio-orbit__track studio-orbit__track--rising">
              <ellipse cx="380" cy="280" rx="305" ry="125" transform="rotate(-27 380 280)" />
              <circle className="studio-orbit__node" cx="630" cy="119" r="4" />
              <circle className="studio-orbit__node" cx="180" cy="456" r="4" />
            </g>
            <g className="studio-orbit__track studio-orbit__track--falling">
              <ellipse cx="380" cy="280" rx="305" ry="125" transform="rotate(27 380 280)" />
              <circle className="studio-orbit__node" cx="107" cy="143" r="3.25" />
            </g>
            <g className="studio-orbit__track studio-orbit__track--level">
              <ellipse cx="380" cy="280" rx="323" ry="70" strokeDasharray="28 6 2 6" />
              <circle className="studio-orbit__node" cx="620" cy="327" r="3.5" />
              <circle className="studio-orbit__node" cx="83" cy="307" r="2.75" />
            </g>
          </g>
        </svg>
        <div className="studio-orbit__core"><CubeMark /></div>
      </div>
      <button className="studio-orbit__toggle" type="button" onClick={() => setPaused(!paused)}>
        {paused ? 'Orbit-Animation fortsetzen' : 'Orbit-Animation pausieren'}
      </button>
    </>
  );
}

function SystemDrawing() {
  const gradientId = useId();
  return (
    <svg className="studio-system" viewBox="0 0 720 510" fill="none">
      <defs>
        <linearGradient id={`${gradientId}-metal`} x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#655871" />
          <stop offset=".48" stopColor="#342d41" />
          <stop offset="1" stopColor="#201b2a" />
        </linearGradient>
        <linearGradient id={`${gradientId}-core`} x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#ba9cde" />
          <stop offset="1" stopColor="#604c80" />
        </linearGradient>
        <radialGradient id={`${gradientId}-shadow`}>
          <stop stopColor="#08070c" stopOpacity=".85" />
          <stop offset="1" stopColor="#08070c" stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse cx="362" cy="322" rx="175" ry="88" fill={`url(#${gradientId}-shadow)`} />
      <g className="studio-system__grid">
        <path d="M38 182 460 28M55 222 503 59M61 265 551 89M52 316 607 113M59 357 655 140M105 388 669 183M152 417 659 233M200 442 646 280M254 468 625 333M313 494 609 389M63 187l250 306M116 170l251 305M167 151l256 303M219 132l258 302M273 112l258 303M327 93l259 302M381 73l259 300M435 53l240 280" />
      </g>
      <g className="studio-system__routes">
        <path d="m122 133 105 0 83 63m-220 76h118l83-38m-182 156h110l93-89m311-166h-97l-92 59m184 81h-100l-66-25m148 144h-118l-56-87M365 95v65m-5 216v52" />
        <path d="M124 139h101l50 38m-180 102h112l38-17m367 21h-94l-52-20m140 140H478l-43-69" opacity=".18" />
      </g>
      <g className="studio-system__stations">
        <path d="m86 132 28-14 28 14-28 14Zm-25 139 29-14 29 14-29 14Zm15 118 32-16 32 16-32 16Zm507-255 33-16 33 16-33 16Zm7 141 30-15 30 15-30 15Zm-26 119 35-17 35 17-35 17ZM344 95l21-10 21 10-21 10Zm-5 332 21-10 21 10-21 10Z" />
      </g>
      <g className="studio-system__core">
        <path d="m237 272 126-63 121 63-121 62Zm0 0v28l126 64 121-64v-28m-121 62v30" />
        <path d="m237 243 126-63 121 63-121 62Zm0 0v19l126 64 121-64v-19m-121 62v21" />
        <path d="M237 213v20l126 63v-21Z" fill="#332b40" />
        <path d="M363 275v21l121-63v-20Z" fill="#211c2c" />
        <path d="m237 213 126-63 121 63-121 62Z" fill={`url(#${gradientId}-metal)`} stroke="#d3c3e3" />
        <path d="m309 213 54-27 53 27-53 27Z" fill={`url(#${gradientId}-core)`} />
        <path d="m337 213 26-13 25 13-25 13Zm26-27v-13m53 40h22m-75 27v18m-54-45h-22" stroke="#cec0df" />
      </g>
      <g className="studio-system__signal">
        <path d="M121 133h106l83 63M89 272h118l45-21m365 24h-100l-51-19M108 390h111l93-89M363 95v55m120 72 43-87h90" />
      </g>
      <g fill="#d2bff1">
        <circle cx="227" cy="133" r="3" /><circle cx="207" cy="272" r="3" />
        <circle cx="517" cy="275" r="3" /><circle cx="219" cy="390" r="3" />
        <circle cx="526" cy="135" r="3" /><circle cx="363" cy="213" r="3" />
      </g>
    </svg>
  );
}

const processDrawings = [
  'M12 32V15h29M12 32h27V15M17 37h30V20M21 27l9-10 7 6M16 17v-6m-3 3h6',
  'M8 24 28 12l20 12v15L28 50 8 39Zm0 0 20 11 20-11M28 35v15M28 12v8m-9 5 9-5 9 5',
  'm8 31 20-10 20 10-20 10Zm0 7 20 10 20-10M8 45l20 10 20-10M18 20l10-6 10 6',
  'M12 35h34M12 20h34M16 16v23m25-23v23M19 26h20m-17-3-3 3 3 3m14-6 3 3-3 3M23 45l4 4 9-9',
  'M46 24a18 18 0 0 0-30-10l-6 7m0-10v10h10m-9 13a18 18 0 0 0 30 10l6-7m0 10V37H37M20 30l8-5 8 5-8 5Z',
  'M9 22 28 11l19 11v17L28 50 9 39Zm0 0 19 11 19-11M28 33v17M20 21l8-5 8 5-8 5Z',
] as const;

export function ProcessDrawing({ step }: { step: number }) {
  return (
    <svg viewBox="0 0 56 60" fill="none" aria-hidden="true" focusable="false">
      <path d={processDrawings[step]} stroke="currentColor" strokeWidth="1.25" strokeLinejoin="round" />
    </svg>
  );
}
