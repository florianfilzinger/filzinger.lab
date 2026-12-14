export type Point = { x: number; y: number };
export type TrailPoint = Point & { time: number };

export const trailLifetime = 145;
export const clamp = (value: number, min: number, max: number) => Math.max(min, Math.min(max, value));

type RibbonPoint = Point & { distance: number };
type RibbonEdge = Point & { dx: number; dy: number; width: number };

function traceTrail(samples: readonly TrailPoint[], length: number, time: number) {
  const head = samples.at(-1);
  if (!head || length < 2) return [];
  const points: RibbonPoint[] = [{ x: head.x, y: head.y, distance: 0 }];
  const cutoff = time - trailLifetime - 70;
  let distance = 0;
  let newer = head;
  for (let index = samples.length - 2; index >= 0; index--) {
    const older = samples[index];
    const segment = Math.hypot(older.x - newer.x, older.y - newer.y);
    if (segment < .1) continue;

    const remaining = Math.min(1, (length - distance) / segment);
    const ageLimit = older.time < cutoff ? clamp((newer.time - cutoff) / (newer.time - older.time), 0, 1) : 1;
    const ratio = Math.min(remaining, ageLimit);
    distance += segment * ratio;
    points.push({ x: newer.x + (older.x - newer.x) * ratio, y: newer.y + (older.y - newer.y) * ratio, distance });
    if (ratio < 1 || distance >= length) break;
    newer = older;
  }
  return distance >= 2 ? points : [];
}

function shapeRibbon(points: readonly RibbonPoint[], spread: number, phase: number): RibbonEdge[] {
  const total = points[points.length - 1].distance;
  const steps = Math.min(24, Math.max(3, Math.ceil(total / 5)));
  const centers: Point[] = [];
  let segment = 1;
  for (let i = 0; i <= steps; i++) {
    const distance = total * i / steps;
    while (segment < points.length - 1 && points[segment].distance < distance) segment++;
    const start = points[segment - 1];
    const end = points[segment];
    const fraction = (distance - start.distance) / (end.distance - start.distance || 1);
    centers.push({ x: start.x + (end.x - start.x) * fraction, y: start.y + (end.y - start.y) * fraction });
  }

  return centers.map((point, index) => {
    const before = centers[Math.max(0, index - 1)];
    const after = centers[Math.min(steps, index + 1)];
    const tx = after.x - before.x;
    const ty = after.y - before.y;
    const magnitude = Math.hypot(tx, ty) || 1;
    const dx = -ty / magnitude;
    const dy = tx / magnitude;
    const progress = index / steps;
    const lift = Math.sin(Math.PI * progress);
    const curve = spread * .32 * lift * Math.sin(progress * 8.5 - phase);
    const width = spread * (1 - progress) ** .88 * (.46 + .91 * Math.sin(Math.PI * progress ** .72));
    return { x: point.x + dx * curve, y: point.y + dy * curve, dx, dy, width };
  });
}

function fillRibbon(
  context: CanvasRenderingContext2D,
  points: readonly RibbonEdge[],
  fill: CanvasGradient,
  scale: number,
  alpha: number,
) {
  const left: Point[] = [];
  const right: Point[] = [];
  for (const { x, y, dx, dy, width } of points) {
    const edge = width * scale;
    left.push({ x: x + dx * edge, y: y + dy * edge });
    right.push({ x: x - dx * edge * .72, y: y - dy * edge * .72 });
  }
  const contour = [...left, ...right.reverse()];
  context.beginPath();
  context.moveTo(contour[0].x, contour[0].y);
  for (let i = 1; i < contour.length - 1; i++) {
    const point = contour[i];
    const next = contour[i + 1];
    context.quadraticCurveTo(point.x, point.y, (point.x + next.x) / 2, (point.y + next.y) / 2);
  }
  context.lineTo(contour[contour.length - 1].x, contour[contour.length - 1].y);
  context.closePath();
  context.globalAlpha = alpha;
  context.fillStyle = fill;
  context.fill();
}

export function paintTrail(context: CanvasRenderingContext2D, samples: readonly TrailPoint[], length: number, power: number, time: number) {
  const points = traceTrail(samples, length, time);
  if (!points.length) return;
  const head = points[0];
  const tail = points[points.length - 1];
  const anchor = Math.hypot(tail.x - head.x, tail.y - head.y) < length * .35 ? points[Math.floor(points.length / 2)] : tail;
  const glow = context.createLinearGradient(head.x, head.y, anchor.x, anchor.y);
  glow.addColorStop(0, '#dcc1ff');
  glow.addColorStop(.36, '#a76aeb');
  glow.addColorStop(.76, 'rgba(113, 59, 190, .54)');
  glow.addColorStop(1, 'rgba(78, 35, 149, 0)');

  const core = context.createLinearGradient(head.x, head.y, anchor.x, anchor.y);
  core.addColorStop(0, '#fffaff');
  core.addColorStop(.2, '#f2e4ff');
  core.addColorStop(.49, 'rgba(195, 141, 255, .9)');
  core.addColorStop(.78, 'rgba(130, 76, 222, .37)');
  core.addColorStop(1, 'rgba(96, 42, 168, 0)');

  const phase = (samples[samples.length - 1].time % 900) / 900 * Math.PI * 2;
  const ribbon = shapeRibbon(points, 3.4 + 6.7 * power, phase);
  fillRibbon(context, ribbon, glow, 1.95, power * .13);
  fillRibbon(context, ribbon, glow, 1.43, power * .27);
  fillRibbon(context, ribbon, glow, .91, power * .51);
  fillRibbon(context, ribbon, core, .48, power ** .72);
}
