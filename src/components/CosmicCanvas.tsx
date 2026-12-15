import { useEffect, useRef } from "react";
import type { RippleTrigger } from "../types";

interface CosmicCanvasProps {
  isEnhancedFlow: boolean;
  rippleTrigger: RippleTrigger | null;
}

const METEOR_WORDS = ["本", "Book", "速読", "精読", "再読", "積読", "乱読", "並読"] as const;
const BLUE_STAR_COLORS = [
  "#38bdf8",
  "#60a5fa",
  "#7dd3fc",
  "#93c5fd",
  "#0ea5e9",
  "#3b82f6",
  "#bae6fd",
];
const METEOR_SPARK_COLORS = ["#ffd27d", "#ff9b3d", "#fb923c", "#fde68a", "#ffb4a2"];
const GODDESS_MOTE_COLORS = ["#fffbeb", "#fef08a", "#fde68a", "#ffd79c", "#ffe4f0"];

const METEOR_INTERVAL_NORMAL_MS = 10000;
const METEOR_INTERVAL_ENHANCED_MS = 5000;

interface TwinkleStar {
  xRatio: number;
  yRatio: number;
  size: number;
  color: string;
  phase: number;
  speed: number;
  hasCross: boolean;
}

interface DepthStar {
  x: number;
  y: number;
  z: number;
  size: number;
  color: string;
  twinklePhase: number;
  twinkleSpeed: number;
}

interface ShootingStar {
  x: number;
  y: number;
  vx: number;
  vy: number;
  length: number;
  alpha: number;
  color: string;
}

interface MeteorSpark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  color: string;
}

interface KanjiMeteor {
  char: string;
  x: number;
  y: number;
  z: number;
  startZ: number;
  vx: number;
  vy: number;
  baseSize: number;
  tilt: number;
  tiltPhase: number;
  tiltSpeed: number;
  tiltAmplitude: number;
  sprite: HTMLCanvasElement;
  sparks: MeteorSpark[];
}

interface BookMote {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  twinkle: number;
  color: string;
}

interface GoldenGoddess {
  x: number;
  y: number;
  baseY: number;
  direction: 1 | -1;
  speedX: number;
  wavePhase: number;
  waveSpeed: number;
  waveAmplitude: number;
  scale: number;
  alpha: number;
  age: number;
  maxAge: number;
  moteCooldown: number;
  haloPhase: number;
}

interface ClickRipple {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  alpha: number;
  color: string;
}

/**
 * ワード（本・Book・速読など）の3D立体スプライトをオフスクリーンCanvasに事前描画する
 */
function createWordMeteorSprite(word: string): HTMLCanvasElement {
  const width = 560;
  const height = 360;
  const cx = width / 2;
  const cy = height / 2;

  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  if (!ctx) return canvas;

  const isAscii = /^[A-Za-z]+$/.test(word);
  const fontSpec = isAscii
    ? '800 156px "Cinzel", "Georgia", serif'
    : word.length === 1
      ? '900 228px "Shippori Mincho", "Noto Sans JP", "Zen Maru Gothic", "Yu Mincho", serif'
      : '900 154px "Shippori Mincho", "Noto Sans JP", "Zen Maru Gothic", "Yu Mincho", serif';

  const drawWord = (
    target: CanvasRenderingContext2D,
    offsetX: number,
    offsetY: number
  ) => {
    target.font = fontSpec;
    target.textAlign = "center";
    target.textBaseline = "middle";
    target.fillText(word, cx + offsetX, cy + 4 + offsetY);
  };

  // 3D立体押し出し（奥行き層）
  const depthLayers = 14;
  for (let i = depthLayers; i >= 1; i -= 1) {
    const t = i / depthLayers;
    const r = Math.round(188 - t * 108);
    const g = Math.round(78 - t * 50);
    const b = Math.round(22 - t * 14);
    ctx.fillStyle = `rgb(${r}, ${g}, ${b})`;
    drawWord(ctx, i * 1.05, i * 1.2);
  }

  // 隕石・星石表面テクスチャ用オフスクリーン
  const face = document.createElement("canvas");
  face.width = width;
  face.height = height;
  const fctx = face.getContext("2d");

  if (fctx) {
    fctx.fillStyle = "#ff9b3d";
    drawWord(fctx, 0, 0);
    fctx.globalCompositeOperation = "source-atop";

    // あたたかい金〜橙〜赤銅のグラデーション
    const baseGrad = fctx.createRadialGradient(cx - 80, cy - 50, 20, cx + 20, cy + 25, 290);
    baseGrad.addColorStop(0, "#fff2bd");
    baseGrad.addColorStop(0.24, "#ffbe55");
    baseGrad.addColorStop(0.54, "#f97316");
    baseGrad.addColorStop(0.82, "#c2410c");
    baseGrad.addColorStop(1, "#7c2d12");
    fctx.fillStyle = baseGrad;
    fctx.fillRect(0, 0, width, height);

    // 岩肌の陰影パッチ
    for (let i = 0; i < 14; i += 1) {
      const px = cx + (Math.random() - 0.5) * 400;
      const py = cy + (Math.random() - 0.5) * 220;
      const rad = 20 + Math.random() * 40;
      const patch = fctx.createRadialGradient(px, py, rad * 0.1, px, py, rad);
      patch.addColorStop(0, "rgba(110, 34, 8, 0.42)");
      patch.addColorStop(0.65, "rgba(154, 52, 18, 0.2)");
      patch.addColorStop(1, "rgba(110, 34, 8, 0)");
      fctx.fillStyle = patch;
      fctx.beginPath();
      fctx.ellipse(px, py, rad, rad * (0.6 + Math.random() * 0.5), Math.random() * Math.PI, 0, Math.PI * 2);
      fctx.fill();
    }

    // 鉱物・星屑の粒
    for (let i = 0; i < 340; i += 1) {
      const px = cx + (Math.random() - 0.5) * 440;
      const py = cy + (Math.random() - 0.5) * 240;
      const pr = 0.8 + Math.random() * 2.2;
      const roll = Math.random();
      if (roll > 0.62) {
        fctx.fillStyle = `rgba(255, 240, 190, ${0.14 + Math.random() * 0.22})`;
      } else if (roll > 0.28) {
        fctx.fillStyle = `rgba(124, 45, 18, ${0.14 + Math.random() * 0.24})`;
      } else {
        fctx.fillStyle = `rgba(255, 170, 72, ${0.14 + Math.random() * 0.2})`;
      }
      fctx.beginPath();
      fctx.arc(px, py, pr, 0, Math.PI * 2);
      fctx.fill();
    }

    // クレーター
    for (let i = 0; i < 28; i += 1) {
      const px = cx + (Math.random() - 0.5) * 400;
      const py = cy + (Math.random() - 0.5) * 210;
      const cr = i < 5 ? 12 + Math.random() * 14 : 4 + Math.random() * 9;
      fctx.save();
      fctx.translate(px, py);
      fctx.beginPath();
      fctx.arc(0, 0, cr * 1.18, 0, Math.PI * 2);
      fctx.strokeStyle = "rgba(255, 224, 158, 0.24)";
      fctx.lineWidth = Math.max(1, cr * 0.14);
      fctx.stroke();

      const craterGrad = fctx.createLinearGradient(-cr, -cr, cr, cr);
      craterGrad.addColorStop(0, "rgba(88, 24, 6, 0.64)");
      craterGrad.addColorStop(0.52, "rgba(180, 68, 16, 0.36)");
      craterGrad.addColorStop(1, "rgba(255, 214, 148, 0.44)");
      fctx.fillStyle = craterGrad;
      fctx.beginPath();
      fctx.arc(0, 0, cr, 0, Math.PI * 2);
      fctx.fill();

      fctx.beginPath();
      fctx.arc(0, 0, cr * 0.92, Math.PI * 0.08, Math.PI * 0.68);
      fctx.strokeStyle = "rgba(255, 244, 214, 0.45)";
      fctx.lineWidth = Math.max(0.8, cr * 0.09);
      fctx.stroke();
      fctx.restore();
    }

    // ハイライト・リム陰影
    const rimShade = fctx.createLinearGradient(70, 30, width - 50, height - 30);
    rimShade.addColorStop(0, "rgba(255, 246, 214, 0.22)");
    rimShade.addColorStop(0.48, "rgba(255, 145, 48, 0)");
    rimShade.addColorStop(1, "rgba(76, 20, 6, 0.42)");
    fctx.fillStyle = rimShade;
    fctx.fillRect(0, 0, width, height);

    ctx.drawImage(face, 0, 0);
  }

  // 外周の発光輪郭
  ctx.save();
  ctx.font = fontSpec;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.lineJoin = "round";
  ctx.lineWidth = 4;
  ctx.strokeStyle = "rgba(255, 224, 158, 0.78)";
  ctx.shadowColor = "rgba(255, 148, 52, 0.88)";
  ctx.shadowBlur = 18;
  ctx.strokeText(word, cx, cy + 4);
  ctx.restore();

  return canvas;
}

function spawnMeteor(
  width: number,
  height: number,
  char: string,
  cache: Map<string, HTMLCanvasElement[]>,
  options?: { initialZ?: number; forcedAngle?: number }
): KanjiMeteor {
  const angles = [-Math.PI * 0.78, -Math.PI * 0.22, Math.PI * 0.78, Math.PI * 0.22];
  const angle =
    options?.forcedAngle ??
    angles[Math.floor(Math.random() * angles.length)] + (Math.random() - 0.5) * 0.24;
  const radiusFactor = 0.18 + Math.random() * 0.14;
  const startZ = 2050;
  const initialZ = options?.initialZ ?? startZ;

  let sprites = cache.get(char);
  if (!sprites) {
    sprites = [createWordMeteorSprite(char), createWordMeteorSprite(char)];
    cache.set(char, sprites);
  }
  const sprite = sprites[Math.floor(Math.random() * sprites.length)];

  return {
    char,
    x: Math.cos(angle) * width * radiusFactor,
    y: Math.sin(angle) * height * radiusFactor,
    z: initialZ,
    startZ,
    vx: Math.cos(angle) * (0.24 + Math.random() * 0.2),
    vy: Math.sin(angle) * (0.18 + Math.random() * 0.16),
    baseSize: 255 + Math.random() * 34,
    tilt: (Math.random() - 0.5) * 0.2,
    tiltPhase: Math.random() * Math.PI * 2,
    tiltSpeed: 0.011 + Math.random() * 0.009,
    tiltAmplitude: 0.12 + Math.random() * 0.08,
    sprite,
    sparks: [],
  };
}

function spawnShootingStar(width: number, height: number): ShootingStar {
  const fromLeft = Math.random() > 0.5;
  const speed = 7.5 + Math.random() * 6.5;
  const angle = fromLeft
    ? Math.PI * (0.14 + Math.random() * 0.14)
    : Math.PI * (0.72 + Math.random() * 0.14);

  return {
    x: fromLeft ? Math.random() * width * 0.55 : width * (0.45 + Math.random() * 0.55),
    y: Math.random() * height * 0.42,
    vx: Math.cos(angle) * speed,
    vy: Math.sin(angle) * speed,
    length: 75 + Math.random() * 90,
    alpha: 0.9,
    color: Math.random() > 0.4 ? "#7dd3fc" : "#fde68a",
  };
}

function spawnGoldenGoddess(width: number, height: number): GoldenGoddess {
  const direction: 1 | -1 = Math.random() > 0.5 ? 1 : -1;
  // 画面内のやや左右寄りの空間にふわっと現れ、ゆらぎながら漂う
  const startX =
    direction === 1
      ? width * (0.12 + Math.random() * 0.25)
      : width * (0.63 + Math.random() * 0.25);
  const baseY = height * (0.22 + Math.random() * 0.36);

  return {
    x: startX,
    y: baseY,
    baseY,
    direction,
    speedX: (0.42 + Math.random() * 0.35) * direction,
    wavePhase: Math.random() * Math.PI * 2,
    waveSpeed: 0.016 + Math.random() * 0.007,
    waveAmplitude: 20 + Math.random() * 18,
    scale: 0.95 + Math.random() * 0.24,
    alpha: 0,
    age: 0,
    maxAge: 680 + Math.floor(Math.random() * 200), // 約11〜14秒かけてふわっと現れて消える
    moteCooldown: 10,
    haloPhase: Math.random() * Math.PI * 2,
  };
}

function spawnBookMote(x: number, y: number, spread = 1): BookMote {
  return {
    x,
    y,
    vx: (Math.random() - 0.5) * 0.55 * spread,
    vy: -0.35 - Math.random() * 0.55,
    size: 1.4 + Math.random() * 2.4,
    alpha: 0.85,
    twinkle: Math.random() * Math.PI * 2,
    color: GODDESS_MOTE_COLORS[Math.floor(Math.random() * GODDESS_MOTE_COLORS.length)],
  };
}

/**
 * 本を持った金の女神をCanvasに描画する
 */
function drawGoldenGoddess(ctx: CanvasRenderingContext2D, g: GoldenGoddess) {
  ctx.save();
  ctx.translate(g.x, g.y);
  ctx.scale(g.direction * g.scale, g.scale);

  const sway = Math.sin(g.wavePhase) * 0.045;
  ctx.rotate(sway);

  // やわらかな金の後光（オーラ）
  const aura = ctx.createRadialGradient(0, -10, 8, 0, -10, 112);
  aura.addColorStop(0, "rgba(255, 249, 214, 0.42)");
  aura.addColorStop(0.38, "rgba(253, 224, 138, 0.24)");
  aura.addColorStop(0.7, "rgba(255, 183, 140, 0.1)");
  aura.addColorStop(1, "rgba(255, 255, 255, 0)");
  ctx.globalAlpha = g.alpha;
  ctx.fillStyle = aura;
  ctx.beginPath();
  ctx.arc(0, -10, 112, 0, Math.PI * 2);
  ctx.fill();

  const robeWave = Math.sin(g.age * 0.055) * 4.5;
  const ribbonWave = Math.cos(g.age * 0.048) * 6;

  // 背後の神聖な黄金の輪（光輪・ティアラ弧）
  ctx.save();
  ctx.translate(-2, -34);
  ctx.rotate(Math.sin(g.haloPhase + g.age * 0.02) * 0.04);
  ctx.strokeStyle = "rgba(254, 240, 138, 0.85)";
  ctx.shadowColor = "#fbbf24";
  ctx.shadowBlur = 16;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(0, 0, 24, 0, Math.PI * 2);
  ctx.stroke();

  // 光輪の小さな光芒
  for (let i = 0; i < 8; i += 1) {
    const a = (i * Math.PI) / 4 + g.age * 0.008;
    ctx.beginPath();
    ctx.moveTo(Math.cos(a) * 26, Math.sin(a) * 26);
    ctx.lineTo(Math.cos(a) * 32, Math.sin(a) * 32);
    ctx.strokeStyle = "rgba(254, 243, 199, 0.55)";
    ctx.lineWidth = 1.1;
    ctx.stroke();
  }
  ctx.restore();

  // 背後へたなびく黄金の羽衣・ストール
  ctx.save();
  const ribbonGrad = ctx.createLinearGradient(-4, -12, -62, 34);
  ribbonGrad.addColorStop(0, "rgba(254, 240, 138, 0.72)");
  ribbonGrad.addColorStop(0.55, "rgba(251, 191, 36, 0.45)");
  ribbonGrad.addColorStop(1, "rgba(255, 214, 170, 0.05)");
  ctx.strokeStyle = ribbonGrad;
  ctx.lineWidth = 4.5;
  ctx.lineCap = "round";
  ctx.shadowColor = "rgba(251, 191, 36, 0.55)";
  ctx.shadowBlur = 10;
  ctx.beginPath();
  ctx.moveTo(-6, -12);
  ctx.bezierCurveTo(-28, -22 + ribbonWave, -48, 2 + ribbonWave * 0.6, -64, 22 - ribbonWave * 0.5);
  ctx.stroke();

  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(-4, 2);
  ctx.bezierCurveTo(-24, 16 - ribbonWave * 0.5, -42, 32 + ribbonWave * 0.5, -56, 46);
  ctx.stroke();
  ctx.restore();

  // 流れる黄金の長い髪（背面）
  const hairGrad = ctx.createLinearGradient(-2, -44, -28, 18);
  hairGrad.addColorStop(0, "#fef08a");
  hairGrad.addColorStop(0.5, "#f59e0b");
  hairGrad.addColorStop(1, "#d97706");
  ctx.fillStyle = hairGrad;
  ctx.shadowColor = "rgba(251, 191, 36, 0.6)";
  ctx.shadowBlur = 12;
  ctx.beginPath();
  ctx.moveTo(4, -44);
  ctx.bezierCurveTo(-14, -44, -24, -26, -26 + robeWave * 0.4, -2);
  ctx.bezierCurveTo(-28, 12, -20, 22, -12, 24);
  ctx.bezierCurveTo(-10, 6, -6, -12, 2, -26);
  ctx.closePath();
  ctx.fill();

  // 黄金のドレス・女神の衣
  const dressGrad = ctx.createLinearGradient(6, -20, -24, 58);
  dressGrad.addColorStop(0, "rgba(255, 251, 235, 0.98)");
  dressGrad.addColorStop(0.38, "rgba(253, 230, 138, 0.92)");
  dressGrad.addColorStop(0.78, "rgba(245, 158, 11, 0.72)");
  dressGrad.addColorStop(1, "rgba(251, 191, 36, 0.14)");
  ctx.fillStyle = dressGrad;
  ctx.shadowColor = "rgba(254, 240, 138, 0.75)";
  ctx.shadowBlur = 16;
  ctx.beginPath();
  ctx.moveTo(-4, -20);
  ctx.bezierCurveTo(6, -18, 12, -4, 14, 18);
  ctx.bezierCurveTo(16, 36, 8, 50, -4 + robeWave * 0.35, 58);
  ctx.bezierCurveTo(-18, 62 - robeWave * 0.3, -36, 54 + robeWave * 0.6, -42, 42 + robeWave * 0.4);
  ctx.bezierCurveTo(-28, 28, -16, 8, -10, -16);
  ctx.closePath();
  ctx.fill();

  // ドレスの黄金のドレープ線
  ctx.strokeStyle = "rgba(255, 251, 235, 0.68)";
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(0, -10);
  ctx.bezierCurveTo(-4, 14, -14, 34, -24 + robeWave * 0.3, 50);
  ctx.moveTo(6, -4);
  ctx.bezierCurveTo(8, 18, 4, 36, -4 + robeWave * 0.2, 54);
  ctx.stroke();

  // 首・頭部（上品な金の輝き）
  ctx.fillStyle = "#fffbeb";
  ctx.shadowColor = "rgba(254, 240, 138, 0.85)";
  ctx.shadowBlur = 12;
  ctx.beginPath();
  ctx.arc(0, -33, 8.5, 0, Math.PI * 2);
  ctx.fill();

  // 前髪と黄金の月冠（クレセント・ティアラ）
  ctx.fillStyle = "#fde047";
  ctx.beginPath();
  ctx.arc(-1.5, -35, 8.6, Math.PI * 0.88, Math.PI * 1.85);
  ctx.fill();

  ctx.strokeStyle = "#fef9c3";
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.arc(1, -43, 5.2, Math.PI * 0.15, Math.PI * 0.95);
  ctx.stroke();

  // 本を抱える腕
  ctx.strokeStyle = "rgba(255, 248, 225, 0.95)";
  ctx.lineWidth = 4.2;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(-2, -16);
  ctx.quadraticCurveTo(8, -6, 17, -4);
  ctx.stroke();

  // === 開いた黄金の本 ===
  ctx.save();
  ctx.translate(22, -6);
  ctx.rotate(-0.18);

  // 本から溢れる光のオーラ
  const bookGlow = ctx.createRadialGradient(0, -2, 2, 0, -2, 30);
  bookGlow.addColorStop(0, "rgba(255, 253, 232, 0.92)");
  bookGlow.addColorStop(0.5, "rgba(254, 240, 138, 0.42)");
  bookGlow.addColorStop(1, "rgba(251, 191, 36, 0)");
  ctx.fillStyle = bookGlow;
  ctx.beginPath();
  ctx.arc(0, -2, 30, 0, Math.PI * 2);
  ctx.fill();

  // 金の表紙（見開き左右）
  ctx.fillStyle = "#d97706";
  ctx.strokeStyle = "#fde68a";
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.moveTo(0, 6);
  ctx.lineTo(-14, 1);
  ctx.lineTo(-12, -11);
  ctx.lineTo(0, -6);
  ctx.lineTo(13, -12);
  ctx.lineTo(15, 0);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // 輝く見開きページ（白金〜クリーム色）
  const pageGrad = ctx.createLinearGradient(-12, -10, 13, 4);
  pageGrad.addColorStop(0, "#fffdf5");
  pageGrad.addColorStop(0.5, "#fef3c7");
  pageGrad.addColorStop(1, "#fffbeb");
  ctx.fillStyle = pageGrad;
  ctx.beginPath();
  ctx.moveTo(0, 4);
  ctx.quadraticCurveTo(-6, -1, -12, 0);
  ctx.lineTo(-11, -10);
  ctx.quadraticCurveTo(-5, -10, 0, -5);
  ctx.quadraticCurveTo(6, -11, 12, -11);
  ctx.lineTo(13, -1);
  ctx.quadraticCurveTo(6, 0, 0, 4);
  ctx.closePath();
  ctx.fill();

  // ページ中央の綴じ線と金文字のきらめき
  ctx.strokeStyle = "rgba(217, 119, 6, 0.55)";
  ctx.lineWidth = 0.9;
  ctx.beginPath();
  ctx.moveTo(0, -5);
  ctx.lineTo(0, 4);
  ctx.stroke();

  ctx.restore();
  ctx.restore();
}

function drawBookMote(ctx: CanvasRenderingContext2D, m: BookMote) {
  const pulse = 0.65 + 0.35 * Math.sin(m.twinkle);
  ctx.save();
  ctx.globalAlpha = m.alpha * pulse;
  ctx.fillStyle = m.color;
  ctx.shadowColor = "#fde047";
  ctx.shadowBlur = 10;
  ctx.beginPath();
  ctx.arc(m.x, m.y, m.size, 0, Math.PI * 2);
  ctx.fill();

  // 小さな十字星きらめき
  if (m.size > 2.2) {
    const r = m.size * 2.4;
    ctx.strokeStyle = "rgba(255, 253, 232, 0.85)";
    ctx.lineWidth = 0.75;
    ctx.beginPath();
    ctx.moveTo(m.x - r, m.y);
    ctx.lineTo(m.x + r, m.y);
    ctx.moveTo(m.x, m.y - r);
    ctx.lineTo(m.x, m.y + r);
    ctx.stroke();
  }
  ctx.restore();
}

export function CosmicCanvas({ isEnhancedFlow, rippleTrigger }: CosmicCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const enhancedRef = useRef<boolean>(isEnhancedFlow);

  const meteorsRef = useRef<KanjiMeteor[]>([]);
  const shootingStarsRef = useRef<ShootingStar[]>([]);
  const goddessesRef = useRef<GoldenGoddess[]>([]);
  const motesRef = useRef<BookMote[]>([]);
  const ripplesRef = useRef<ClickRipple[]>([]);
  const spriteCacheRef = useRef<Map<string, HTMLCanvasElement[]>>(new Map());
  const meteorIndexRef = useRef<number>(1); // 初期文字「本」の次から順番に「Book」「速読」「精読」「再読」「積読」「乱読」「並読」

  useEffect(() => {
    enhancedRef.current = isEnhancedFlow;
  }, [isEnhancedFlow]);

  useEffect(() => {
    if (!rippleTrigger) return;
    const width = window.innerWidth;
    const height = window.innerHeight;
    const x = rippleTrigger.x ?? width / 2;
    const y = rippleTrigger.y ?? height * 0.32;

    ripplesRef.current.push(
      { x, y, radius: 10, maxRadius: 190, alpha: 0.82, color: "#fde68a" },
      { x, y, radius: 4, maxRadius: 130, alpha: 0.65, color: "#7dd3fc" }
    );

    for (let i = 0; i < 8; i += 1) {
      motesRef.current.push(
        spawnBookMote(x + (Math.random() - 0.5) * 38, y + (Math.random() - 0.5) * 28, 1.8)
      );
    }

    if (rippleTrigger.summonGoddess && goddessesRef.current.length < 2) {
      goddessesRef.current.push(spawnGoldenGoddess(width, height));
    }
  }, [rippleTrigger]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const startTime = performance.now();
    // 10秒に1回ずつ「本・Book・速読・精読・再読・積読・乱読・並読」がふわっと迫ってくる
    let nextMeteorAt = startTime + METEOR_INTERVAL_NORMAL_MS;
    let nextShootingAt = startTime + 2600 + Math.random() * 2800;
    let nextGoddessAt = startTime + 2800; // 初回は約2.8秒後にふわっと登場

    // 初期表示で最初の「本」が奥からふわっと迫ってきている状態にしておく
    meteorIndexRef.current = 1;
    meteorsRef.current = [
      spawnMeteor(width, height, METEOR_WORDS[0], spriteCacheRef.current, {
        initialZ: 1450,
        forcedAngle: -Math.PI * 0.22,
      }),
    ];

    const depthStars: DepthStar[] = Array.from({ length: 220 }, () => ({
      x: (Math.random() - 0.5) * width * 1.45,
      y: (Math.random() - 0.5) * height * 1.45,
      z: Math.random() * width,
      size: Math.random() * 2 + 0.65,
      color: BLUE_STAR_COLORS[Math.floor(Math.random() * BLUE_STAR_COLORS.length)],
      twinklePhase: Math.random() * Math.PI * 2,
      twinkleSpeed: 0.03 + Math.random() * 0.05,
    }));

    const twinkleStars: TwinkleStar[] = Array.from({ length: 95 }, () => ({
      xRatio: Math.random(),
      yRatio: Math.random(),
      size: 0.8 + Math.random() * 1.9,
      color: BLUE_STAR_COLORS[Math.floor(Math.random() * BLUE_STAR_COLORS.length)],
      phase: Math.random() * Math.PI * 2,
      speed: 0.015 + Math.random() * 0.035,
      hasCross: Math.random() < 0.26,
    }));

    window.addEventListener("resize", resize);

    const frame = (now: number) => {
      const enhanced = enhancedRef.current;
      const starSpeed = enhanced ? 5.6 : 1.05;

      ctx.clearRect(0, 0, width, height);

      // 10秒に1回、本 → Book → 速読 → 精読 → 再読 → 積読 → 乱読 → 並読 の順でふわっと生成
      if (now >= nextMeteorAt) {
        const word = METEOR_WORDS[meteorIndexRef.current % METEOR_WORDS.length];
        meteorIndexRef.current += 1;
        meteorsRef.current.push(spawnMeteor(width, height, word, spriteCacheRef.current));
        nextMeteorAt =
          now + (enhanced ? METEOR_INTERVAL_ENHANCED_MS : METEOR_INTERVAL_NORMAL_MS);
      }

      if (now >= nextShootingAt) {
        shootingStarsRef.current.push(spawnShootingStar(width, height));
        nextShootingAt = now + (enhanced ? 2400 : 4800) + Math.random() * 4200;
      }

      // たまに本を持った金の女神がふわっと登場
      if (now >= nextGoddessAt) {
        if (goddessesRef.current.length < 2) {
          goddessesRef.current.push(spawnGoldenGoddess(width, height));
        }
        nextGoddessAt = now + (enhanced ? 9000 : 15000) + Math.random() * 8000;
      }

      const cx = width / 2;
      const cy = height / 2;

      // 背景のまたたく星々
      for (const s of twinkleStars) {
        s.phase += s.speed;
        const glow = 0.42 + 0.58 * (0.5 + 0.5 * Math.sin(s.phase));
        const sx = s.xRatio * width;
        const sy = s.yRatio * height;
        ctx.save();
        ctx.globalAlpha = glow * 0.9;
        ctx.fillStyle = s.color;
        ctx.shadowColor = "#38bdf8";
        ctx.shadowBlur = 8;
        ctx.beginPath();
        ctx.arc(sx, sy, s.size, 0, Math.PI * 2);
        ctx.fill();

        if (s.hasCross && glow > 0.72) {
          const arm = s.size * 3.6;
          ctx.strokeStyle = "#bae6fd";
          ctx.globalAlpha = (glow - 0.55) * 1.1;
          ctx.lineWidth = 0.85;
          ctx.beginPath();
          ctx.moveTo(sx - arm, sy);
          ctx.lineTo(sx + arm, sy);
          ctx.moveTo(sx, sy - arm);
          ctx.lineTo(sx, sy + arm);
          ctx.stroke();
        }
        ctx.restore();
      }

      // 奥行きを持って近づく星々
      for (const s of depthStars) {
        const prevZ = s.z;
        s.z -= starSpeed;
        s.twinklePhase += s.twinkleSpeed;

        if (s.z <= 1) {
          s.x = (Math.random() - 0.5) * width * 1.45;
          s.y = (Math.random() - 0.5) * height * 1.45;
          s.z = width;
          continue;
        }

        const scale = 320 / s.z;
        const px = s.x * scale + cx;
        const py = s.y * scale + cy;
        if (px < -24 || px > width + 24 || py < -24 || py > height + 24) continue;

        const depthRatio = Math.max(0, Math.min(1, 1 - s.z / width));
        const twinkle = 0.75 + 0.25 * Math.sin(s.twinklePhase);
        const alpha = Math.min(1, depthRatio * 1.15) * twinkle;

        if (enhanced) {
          const prevScale = 320 / prevZ;
          const prevX = s.x * prevScale + cx;
          const prevY = s.y * prevScale + cy;
          ctx.beginPath();
          ctx.strokeStyle = s.color;
          ctx.globalAlpha = alpha * 0.85;
          ctx.lineWidth = Math.max(1.1, s.size * 0.95);
          ctx.moveTo(prevX, prevY);
          ctx.lineTo(px, py);
          ctx.stroke();
        } else {
          const r = Math.max(0.75, depthRatio * s.size * 1.75);
          ctx.beginPath();
          ctx.fillStyle = s.color;
          ctx.globalAlpha = alpha * 0.28;
          ctx.arc(px, py, r * 2.4, 0, Math.PI * 2);
          ctx.fill();

          ctx.beginPath();
          ctx.fillStyle = s.color;
          ctx.globalAlpha = alpha;
          ctx.arc(px, py, r, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // 流れ星
      for (let i = shootingStarsRef.current.length - 1; i >= 0; i -= 1) {
        const star = shootingStarsRef.current[i];
        star.x += star.vx;
        star.y += star.vy;
        star.alpha -= 0.015;

        if (
          star.alpha <= 0 ||
          star.x < -200 ||
          star.x > width + 200 ||
          star.y > height + 200
        ) {
          shootingStarsRef.current.splice(i, 1);
          continue;
        }

        const mag = Math.hypot(star.vx, star.vy) || 1;
        const tailX = star.x - (star.vx / mag) * star.length;
        const tailY = star.y - (star.vy / mag) * star.length;
        const grad = ctx.createLinearGradient(star.x, star.y, tailX, tailY);
        grad.addColorStop(0, `rgba(255, 250, 230, ${star.alpha})`);
        grad.addColorStop(0.32, star.color);
        grad.addColorStop(1, "rgba(56, 189, 248, 0)");

        ctx.save();
        ctx.globalAlpha = star.alpha;
        ctx.strokeStyle = grad;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(star.x, star.y);
        ctx.lineTo(tailX, tailY);
        ctx.stroke();
        ctx.restore();
      }

      // 「本・Book・速読・精読・再読・積読・乱読・並読」（奥から手前へふわっと）
      meteorsRef.current.sort((a, b) => b.z - a.z);
      for (let i = meteorsRef.current.length - 1; i >= 0; i -= 1) {
        const m = meteorsRef.current[i];
        const speedZ = enhanced ? 6.4 : 2.8;
        m.z -= speedZ;
        m.x += m.vx;
        m.y += m.vy;
        m.tiltPhase += m.tiltSpeed;

        if (m.z <= 110) {
          meteorsRef.current.splice(i, 1);
          continue;
        }

        const scale = 380 / m.z;
        const px = m.x * scale + cx;
        const py = m.y * scale + cy;
        const drawH = m.baseSize * scale;
        const drawW = drawH * (560 / 360);

        if (px + drawW < -180 || px - drawW > width + 180 || py + drawH < -180 || py - drawH > height + 180) {
          meteorsRef.current.splice(i, 1);
          continue;
        }

        const fadeIn = Math.min(1, (m.startZ - m.z) / 520);
        const fadeOut = m.z < 210 ? (m.z - 110) / 100 : 1;
        const alpha = Math.max(0, Math.min(0.96, fadeIn * fadeOut));

        if (drawH > 46 && Math.random() < 0.45) {
          const sa = Math.random() * Math.PI * 2;
          const sr = drawW * (0.2 + Math.random() * 0.22);
          m.sparks.push({
            x: px + Math.cos(sa) * sr,
            y: py + Math.sin(sa) * sr * 0.72,
            vx: (Math.random() - 0.5) * 1.1,
            vy: (Math.random() - 0.5) * 1.1 - 0.2,
            size: 1.1 + Math.random() * 2.4,
            alpha: 0.65 * alpha,
            color: METEOR_SPARK_COLORS[Math.floor(Math.random() * METEOR_SPARK_COLORS.length)],
          });
        }

        for (let j = m.sparks.length - 1; j >= 0; j -= 1) {
          const sp = m.sparks[j];
          sp.x += sp.vx;
          sp.y += sp.vy;
          sp.alpha *= 0.94;
          if (sp.alpha < 0.02) {
            m.sparks.splice(j, 1);
            continue;
          }
          ctx.beginPath();
          ctx.fillStyle = sp.color;
          ctx.globalAlpha = sp.alpha;
          ctx.arc(sp.x, sp.y, sp.size, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.save();
        ctx.translate(px, py);
        const glowRadius = drawW * 0.58;
        const haloGrad = ctx.createRadialGradient(0, 0, drawH * 0.14, 0, 0, glowRadius);
        haloGrad.addColorStop(0, "rgba(255, 190, 96, 0.3)");
        haloGrad.addColorStop(0.55, "rgba(249, 115, 22, 0.12)");
        haloGrad.addColorStop(1, "rgba(249, 115, 22, 0)");
        ctx.globalAlpha = alpha;
        ctx.fillStyle = haloGrad;
        ctx.beginPath();
        ctx.arc(0, 0, glowRadius, 0, Math.PI * 2);
        ctx.fill();

        const rot = m.tilt + Math.sin(m.tiltPhase) * m.tiltAmplitude;
        ctx.rotate(rot);
        ctx.drawImage(m.sprite, -drawW / 2, -drawH / 2, drawW, drawH);
        ctx.restore();
      }

      // 本を持った金の女神（ふわっと現れ、漂い、ふわっと消える）
      for (let i = goddessesRef.current.length - 1; i >= 0; i -= 1) {
        const g = goddessesRef.current[i];
        g.age += 1;
        g.x += g.speedX * (enhanced ? 1.25 : 1);
        g.wavePhase += g.waveSpeed;
        g.y = g.baseY + Math.sin(g.wavePhase) * g.waveAmplitude;

        // ふわっと出現し、最後もふわっとフェードアウトする滑らかな曲線
        const fadeIn = Math.min(1, g.age / 120);
        const fadeOut = Math.min(1, Math.max(0, (g.maxAge - g.age) / 140));
        const edgeFade = Math.min(
          1,
          Math.max(0, Math.min(g.x + 80, width + 80 - g.x) / 140)
        );
        const targetAlpha = 0.9 * fadeIn * fadeOut * edgeFade;
        g.alpha += (targetAlpha - g.alpha) * 0.08;

        // 開いた本から立ち昇る金の光の粒
        g.moteCooldown -= 1;
        if (g.moteCooldown <= 0 && g.alpha > 0.28) {
          const bookWorldX = g.x + g.direction * 22 * g.scale;
          const bookWorldY = g.y - 8 * g.scale;
          motesRef.current.push(
            spawnBookMote(
              bookWorldX + (Math.random() - 0.5) * 16,
              bookWorldY + (Math.random() - 0.5) * 10
            )
          );
          g.moteCooldown = 14 + Math.floor(Math.random() * 14);
        }

        drawGoldenGoddess(ctx, g);

        if (g.age >= g.maxAge || g.x < -160 || g.x > width + 160) {
          goddessesRef.current.splice(i, 1);
        }
      }

      // 金の光の粒（本・クリック波紋から舞う）
      for (let i = motesRef.current.length - 1; i >= 0; i -= 1) {
        const m = motesRef.current[i];
        m.twinkle += 0.08;
        m.x += m.vx + Math.sin(m.twinkle * 0.6) * 0.25;
        m.y += m.vy;
        m.alpha -= 0.0065;
        if (m.alpha <= 0.02 || m.y < -30) {
          motesRef.current.splice(i, 1);
          continue;
        }
        drawBookMote(ctx, m);
      }

      // クリック波紋
      ctx.save();
      for (let i = ripplesRef.current.length - 1; i >= 0; i -= 1) {
        const r = ripplesRef.current[i];
        ctx.beginPath();
        ctx.arc(r.x, r.y, r.radius, 0, Math.PI * 2);
        ctx.strokeStyle = r.color;
        ctx.shadowColor = r.color;
        ctx.shadowBlur = 16;
        ctx.globalAlpha = r.alpha;
        ctx.lineWidth = 2;
        ctx.stroke();
        r.radius += 5.2;
        r.alpha *= 0.93;
        if (r.radius >= r.maxRadius || r.alpha <= 0.02) {
          ripplesRef.current.splice(i, 1);
        }
      }
      ctx.restore();

      ctx.globalAlpha = 1;
      rafId = window.requestAnimationFrame(frame);
    };

    rafId = window.requestAnimationFrame(frame);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <div className={`mystic-bg ${isEnhancedFlow ? "enhanced" : ""}`} aria-hidden="true">
      <div className="nebula-layer nebula-rose" />
      <div className="nebula-layer nebula-peach" />
      <div className="nebula-layer nebula-lavender" />
      <div className="nebula-layer nebula-warm-glow" />
      <canvas ref={canvasRef} className="starfield-canvas" />
    </div>
  );
}
