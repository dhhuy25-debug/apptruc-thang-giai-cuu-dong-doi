import type { Biome } from '../types/game';

// Soldier sprite sheet: 3 cols x 2 rows
// 0: Wave (0,0) | 1: Climb A (1,0) | 2: Climb B (2,0)
// 3: Cheer (0,1) | 4: Sad (1,1) | 5: Salute (2,1)
const soldierSheet = new Image();
soldierSheet.src = '/images/soldier_sheet.png';

// Helicopter sprite sheet: 2 cols x 2 rows
// 0: Fly 1 (0,0) | 1: Fly 2 (1,0) | 2: Tilt forward (0,1) | 3: Hover door open (1,1)
const heliSheet = new Image();
heliSheet.src = '/images/heli_sheet.png';

export function drawSoldierFrame(
  ctx: CanvasRenderingContext2D,
  frameIdx: number,
  cx: number,
  bottomY: number,
  heightPx: number,
): void {
  if (!soldierSheet.complete || soldierSheet.naturalWidth === 0) return;
  const cols = 3;
  const rows = 2;
  const cw = soldierSheet.naturalWidth / cols;
  const ch = soldierSheet.naturalHeight / rows;
  const col = frameIdx % cols;
  const row = Math.floor(frameIdx / cols);
  const w = heightPx * (cw / ch);
  ctx.drawImage(
    soldierSheet,
    col * cw,
    row * ch,
    cw,
    ch,
    cx - w / 2,
    bottomY - heightPx,
    w,
    heightPx,
  );
}

export function drawHeliFrame(
  ctx: CanvasRenderingContext2D,
  frameIdx: number,
  cx: number,
  cy: number,
  widthPx: number,
): void {
  if (!heliSheet.complete || heliSheet.naturalWidth === 0) return;
  const cols = 2;
  const rows = 2;
  const cw = heliSheet.naturalWidth / cols;
  const ch = heliSheet.naturalHeight / rows;
  const col = frameIdx % cols;
  const row = Math.floor(frameIdx / cols);
  const h = widthPx * (ch / cw);
  ctx.drawImage(
    heliSheet,
    col * cw,
    row * ch,
    cw,
    ch,
    cx - widthPx / 2,
    cy - h / 2,
    widthPx,
    h,
  );
}

export function drawBiomeBackground(
  ctx: CanvasRenderingContext2D,
  W: number,
  H: number,
  biome: Biome,
  scrollX: number,
): void {
  const groundY = H * 0.78;

  // 1. Sky Gradient
  const skyGrad = ctx.createLinearGradient(0, 0, 0, groundY);
  skyGrad.addColorStop(0, biome.skyTop);
  skyGrad.addColorStop(1, biome.skyBot);
  ctx.fillStyle = skyGrad;
  ctx.fillRect(0, 0, W, groundY);

  // Sun
  ctx.save();
  ctx.fillStyle = biome.sunColor;
  ctx.globalAlpha = 0.85;
  ctx.beginPath();
  ctx.arc(W * 0.82, H * 0.2, Math.min(W, H) * 0.065, 0, Math.PI * 2);
  ctx.fill();
  ctx.globalAlpha = 0.22;
  ctx.beginPath();
  ctx.arc(W * 0.82, H * 0.2, Math.min(W, H) * 0.11, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Clouds
  ctx.save();
  ctx.fillStyle = 'rgba(255,255,255,0.68)';
  for (let i = 0; i < 5; i++) {
    const cx =
      (((i * 340 - scrollX * 0.15) % (W + 300)) + (W + 300)) % (W + 300) - 150;
    const cy = H * (0.12 + (i % 3) * 0.08);
    ctx.beginPath();
    ctx.ellipse(cx, cy, 55, 20, 0, 0, Math.PI * 2);
    ctx.ellipse(cx + 30, cy - 10, 40, 22, 0, 0, Math.PI * 2);
    ctx.ellipse(cx - 28, cy - 5, 35, 16, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();

  // 2. Far Mountains / Dunes (Parallax 0.25)
  ctx.fillStyle = biome.farMount;
  ctx.beginPath();
  ctx.moveTo(0, groundY);
  for (let x = 0; x <= W + 80; x += 80) {
    const wx = x + scrollX * 0.25;
    const peak =
      biome.propType === 'desert'
        ? Math.sin(wx * 0.004) * 45 + 65
        : Math.abs(Math.sin(wx * 0.005)) * 125 + 45;
    ctx.lineTo(x, groundY - peak);
  }
  ctx.lineTo(W, groundY);
  ctx.closePath();
  ctx.fill();

  // 3. Near Hills (Parallax 0.5)
  ctx.fillStyle = biome.nearMount;
  ctx.beginPath();
  ctx.moveTo(0, groundY);
  for (let x = 0; x <= W + 60; x += 60) {
    const wx = x + scrollX * 0.5;
    const hill = Math.sin(wx * 0.007 + 1.2) * 32 + 42;
    ctx.lineTo(x, groundY - hill);
  }
  ctx.lineTo(W, groundY);
  ctx.closePath();
  ctx.fill();

  // 4. Ground Plane (78% to 100%)
  const grdGrad = ctx.createLinearGradient(0, groundY, 0, H);
  grdGrad.addColorStop(0, biome.groundTop);
  grdGrad.addColorStop(1, biome.groundBot);
  ctx.fillStyle = grdGrad;
  ctx.fillRect(0, groundY, W, H - groundY);

  // Horizon highlight line
  ctx.fillStyle = 'rgba(255,255,255,0.16)';
  ctx.fillRect(0, groundY, W, 3);

  // 5. Scenery Props anchored near groundY
  for (let i = 0; i < 8; i++) {
    const px =
      (((i * 220 - scrollX * 0.85) % (W + 240)) + (W + 240)) % (W + 240) - 120;
    const py = groundY + 8;
    if (biome.propType === 'desert') {
      ctx.fillStyle = '#15803d';
      ctx.fillRect(px - 6, py - 48, 12, 48);
      ctx.fillRect(px - 18, py - 34, 12, 8);
      ctx.fillRect(px - 18, py - 44, 7, 15);
      ctx.fillRect(px + 6, py - 28, 12, 8);
      ctx.fillRect(px + 11, py - 40, 7, 18);
    } else if (biome.propType === 'meadow') {
      ctx.fillStyle = '#3f6212';
      ctx.beginPath();
      ctx.arc(px, py - 8, 16, Math.PI, 0);
      ctx.arc(px + 14, py - 6, 12, Math.PI, 0);
      ctx.fill();
      ctx.fillStyle = i % 2 === 0 ? '#fde047' : '#f472b6';
      ctx.beginPath();
      ctx.arc(px - 4, py - 14, 3, 0, Math.PI * 2);
      ctx.arc(px + 10, py - 10, 3, 0, Math.PI * 2);
      ctx.fill();
    } else {
      ctx.fillStyle = '#451a03';
      ctx.fillRect(px - 5, py - 26, 10, 26);
      ctx.fillStyle = biome.propType === 'pine' ? '#14532d' : '#166534';
      ctx.beginPath();
      ctx.moveTo(px - 26, py - 22);
      ctx.lineTo(px, py - 74);
      ctx.lineTo(px + 26, py - 22);
      ctx.closePath();
      ctx.fill();
    }
  }
}

export function drawSoldierShadow(
  ctx: CanvasRenderingContext2D,
  cx: number,
  groundY: number,
): void {
  ctx.save();
  ctx.fillStyle = 'rgba(0,0,0,0.3)';
  ctx.beginPath();
  ctx.ellipse(cx, groundY + 10, 28, 7, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

export function drawRope(
  ctx: CanvasRenderingContext2D,
  x: number,
  y1: number,
  y2: number,
): void {
  if (y2 <= y1) return;
  ctx.save();
  ctx.strokeStyle = '#78350f';
  ctx.lineWidth = 5;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x, y1);
  ctx.lineTo(x, y2);
  ctx.stroke();

  ctx.strokeStyle = '#d97706';
  ctx.lineWidth = 2;
  ctx.setLineDash([6, 6]);
  ctx.beginPath();
  ctx.moveTo(x, y1);
  ctx.lineTo(x, y2);
  ctx.stroke();
  ctx.restore();
}

function roundRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
): void {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

export function drawEmotionBubble(
  ctx: CanvasRenderingContext2D,
  canvasWidth: number,
  cx: number,
  cy: number,
  text: string,
  bgColor: string,
  textColor: string,
): void {
  ctx.save();
  ctx.font = 'bold 15px "Be Vietnam Pro", sans-serif';
  const tw = ctx.measureText(text).width;
  const bw = tw + 28;
  const bh = 34;
  const rx = Math.max(12, Math.min(canvasWidth - bw - 12, cx - bw / 2));
  const ry = Math.max(56, cy - bh / 2);

  ctx.fillStyle = bgColor;
  ctx.strokeStyle = '#fde047';
  ctx.lineWidth = 2;
  roundRect(ctx, rx, ry, bw, bh, 12);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = textColor;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, rx + bw / 2, ry + bh / 2);
  ctx.restore();
}
