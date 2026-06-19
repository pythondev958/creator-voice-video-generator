import type {
  CanvasText,
  TemplateId,
  TemplateOption,
  TextColorId,
  VideoFormat,
} from "../types";

export const mobileVideoFormat: VideoFormat = {
  id: "mobile",
  label: "Mobile video",
  width: 1080,
  height: 1920,
  description: "Vertical 1080x1920",
};

export const templateOptions: TemplateOption[] = [
  {
    id: "black-rings",
    name: "Black Rings",
    description: "Expanding thin rings on a black background.",
  },
  {
    id: "dark-blue",
    name: "Dark Blue Discipline",
    description: "Slow light waves with restrained particles.",
  },
  {
    id: "green-recovery",
    name: "Green Recovery",
    description: "Soft pulsing circles with a calm recovery mood.",
  },
  {
    id: "minimal-text",
    name: "Minimal Text",
    description: "Plain dark background with gentle text fading.",
  },
  {
    id: "square-pulse",
    name: "Square Pulse",
    description: "Fast nested squares opening from the center.",
  },
  {
    id: "orbital-lines",
    name: "Orbital Lines",
    description: "Moving arcs and small objects circling quickly.",
  },
  {
    id: "quick-bars",
    name: "Quick Bars",
    description: "Clean vertical bars sliding with faster motion.",
  },
];

export const textColors: Record<TextColorId, string> = {
  white: "#f8fafc",
  "light-grey": "#d7dde7",
  "soft-gold": "#e8c878",
  "light-green": "#a7f3d0",
};

export type RenderFrameOptions = {
  canvas: HTMLCanvasElement;
  templateId: TemplateId;
  text: CanvasText;
  elapsedSeconds: number;
  durationSeconds: number;
  format: VideoFormat;
};

export function renderFrame({
  canvas,
  templateId,
  text,
  elapsedSeconds,
  durationSeconds,
  format,
}: RenderFrameOptions): void {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const { width, height } = format;
  if (canvas.width !== width) canvas.width = width;
  if (canvas.height !== height) canvas.height = height;

  if (templateId === "black-rings") drawBlackRings(ctx, width, height, elapsedSeconds);
  if (templateId === "dark-blue") drawDarkBlue(ctx, width, height, elapsedSeconds);
  if (templateId === "green-recovery") drawGreenRecovery(ctx, width, height, elapsedSeconds);
  if (templateId === "minimal-text") drawMinimalText(ctx, width, height, elapsedSeconds);
  if (templateId === "square-pulse") drawSquarePulse(ctx, width, height, elapsedSeconds);
  if (templateId === "orbital-lines") drawOrbitalLines(ctx, width, height, elapsedSeconds);
  if (templateId === "quick-bars") drawQuickBars(ctx, width, height, elapsedSeconds);

  drawText(ctx, width, height, text, elapsedSeconds, durationSeconds, templateId);
}

function drawBlackRings(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  t: number,
) {
  ctx.fillStyle = "#020304";
  ctx.fillRect(0, 0, width, height);

  const centerX = width / 2;
  const centerY = height / 2;
  const maxRadius = Math.hypot(width, height) * 0.42;

  for (let i = 0; i < 8; i += 1) {
    const progress = ((t * 0.08 + i / 8) % 1 + 1) % 1;
    const radius = 80 + progress * maxRadius;
    const alpha = 0.28 * (1 - progress);

    ctx.beginPath();
    ctx.arc(centerX, centerY, radius, 0, Math.PI * 2);
    ctx.strokeStyle = `rgba(230, 236, 245, ${alpha})`;
    ctx.lineWidth = Math.max(2, width * 0.0016);
    ctx.stroke();
  }
}

function drawDarkBlue(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  t: number,
) {
  const gradient = ctx.createLinearGradient(0, 0, width, height);
  gradient.addColorStop(0, "#06111f");
  gradient.addColorStop(0.48, "#08223c");
  gradient.addColorStop(1, "#020817");
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, width, height);

  drawSoftWave(ctx, width, height, t, "#4f8fd9", 0.15, height * 0.25);
  drawSoftWave(ctx, width, height, t + 8, "#7dd3fc", 0.08, height * 0.6);

  for (let i = 0; i < 54; i += 1) {
    const x = ((i * 127.7 + Math.sin(t * 0.08 + i) * 18) % width + width) % width;
    const y = ((i * 81.3 + t * (5 + (i % 4)) * 0.35) % height + height) % height;
    const pulse = 0.4 + Math.sin(t * 0.6 + i) * 0.22;
    ctx.fillStyle = `rgba(200, 230, 255, ${0.08 + pulse * 0.08})`;
    ctx.beginPath();
    ctx.arc(x, y, Math.max(1.5, width * 0.0015), 0, Math.PI * 2);
    ctx.fill();
  }
}

function drawGreenRecovery(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  t: number,
) {
  const gradient = ctx.createRadialGradient(
    width * 0.5,
    height * 0.46,
    width * 0.1,
    width * 0.5,
    height * 0.46,
    Math.max(width, height),
  );
  gradient.addColorStop(0, "#123b2a");
  gradient.addColorStop(0.58, "#062015");
  gradient.addColorStop(1, "#020604");
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, width, height);

  const pulse = 0.5 + Math.sin(t * 0.7) * 0.5;
  for (let i = 0; i < 5; i += 1) {
    const radius = width * (0.12 + i * 0.085 + pulse * 0.018);
    ctx.beginPath();
    ctx.arc(width / 2, height * 0.44, radius, 0, Math.PI * 2);
    ctx.strokeStyle = `rgba(167, 243, 208, ${0.14 - i * 0.018})`;
    ctx.lineWidth = Math.max(2, width * 0.002);
    ctx.stroke();
  }
}

function drawMinimalText(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  t: number,
) {
  const gradient = ctx.createLinearGradient(0, 0, 0, height);
  gradient.addColorStop(0, "#121416");
  gradient.addColorStop(1, "#050607");
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, width, height);

  const vignette = ctx.createRadialGradient(
    width / 2,
    height / 2,
    width * 0.1,
    width / 2,
    height / 2,
    Math.max(width, height) * 0.6,
  );
  vignette.addColorStop(0, `rgba(255, 255, 255, ${0.03 + Math.sin(t * 0.35) * 0.015})`);
  vignette.addColorStop(1, "rgba(0, 0, 0, 0.46)");
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, width, height);
}

function drawSquarePulse(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  t: number,
) {
  const gradient = ctx.createLinearGradient(0, 0, width, height);
  gradient.addColorStop(0, "#07090d");
  gradient.addColorStop(0.52, "#10151d");
  gradient.addColorStop(1, "#050607");
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, width, height);

  const centerX = width / 2;
  const centerY = height * 0.45;
  const base = Math.min(width, height);

  for (let i = 0; i < 9; i += 1) {
    const progress = ((t * 0.75 + i / 9) % 1 + 1) % 1;
    const size = base * (0.08 + progress * 0.62);
    const alpha = 0.36 * (1 - progress);
    const rotation = t * 0.25 + i * 0.15;

    ctx.save();
    ctx.translate(centerX, centerY);
    ctx.rotate(rotation);
    ctx.strokeStyle = `rgba(232, 200, 120, ${alpha})`;
    ctx.lineWidth = Math.max(3, base * 0.004);
    ctx.strokeRect(-size / 2, -size / 2, size, size);
    ctx.restore();
  }
}

function drawOrbitalLines(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  t: number,
) {
  const gradient = ctx.createRadialGradient(
    width * 0.5,
    height * 0.42,
    width * 0.08,
    width * 0.5,
    height * 0.42,
    Math.max(width, height) * 0.72,
  );
  gradient.addColorStop(0, "#17202c");
  gradient.addColorStop(0.55, "#07101a");
  gradient.addColorStop(1, "#020406");
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, width, height);

  const centerX = width / 2;
  const centerY = height * 0.44;
  const base = Math.min(width, height);

  for (let i = 0; i < 5; i += 1) {
    const radiusX = base * (0.2 + i * 0.07);
    const radiusY = radiusX * (0.52 + i * 0.035);
    ctx.save();
    ctx.translate(centerX, centerY);
    ctx.rotate(t * (0.42 + i * 0.08) + i * 0.7);
    ctx.beginPath();
    ctx.ellipse(0, 0, radiusX, radiusY, 0, Math.PI * 0.12, Math.PI * 1.62);
    ctx.strokeStyle = `rgba(167, 243, 208, ${0.18 - i * 0.018})`;
    ctx.lineWidth = Math.max(2, base * 0.003);
    ctx.stroke();

    const dotAngle = t * (1.8 + i * 0.18) + i;
    const dotX = Math.cos(dotAngle) * radiusX;
    const dotY = Math.sin(dotAngle) * radiusY;
    ctx.fillStyle = `rgba(240, 201, 109, ${0.82 - i * 0.08})`;
    ctx.beginPath();
    ctx.arc(dotX, dotY, base * 0.012, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
}

function drawQuickBars(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  t: number,
) {
  const gradient = ctx.createLinearGradient(0, 0, 0, height);
  gradient.addColorStop(0, "#080b10");
  gradient.addColorStop(0.48, "#141923");
  gradient.addColorStop(1, "#05070a");
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, width, height);

  const barCount = 13;
  const barWidth = width / barCount;

  for (let i = 0; i < barCount; i += 1) {
    const phase = t * 1.2 + i * 0.38;
    const offset = Math.sin(phase) * height * 0.09;
    const alpha = 0.08 + (Math.sin(phase + 1.2) + 1) * 0.055;
    ctx.fillStyle = i % 2 === 0
      ? `rgba(216, 180, 95, ${alpha})`
      : `rgba(139, 214, 173, ${alpha})`;
    ctx.fillRect(i * barWidth, offset, barWidth * 0.72, height);
  }

  ctx.fillStyle = "rgba(0, 0, 0, 0.24)";
  ctx.fillRect(0, 0, width, height);
}
function drawSoftWave(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  t: number,
  color: string,
  alpha: number,
  yBase: number,
) {
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.strokeStyle = color;
  ctx.lineWidth = Math.max(18, height * 0.025);
  ctx.filter = "blur(18px)";
  ctx.beginPath();
  for (let x = -20; x <= width + 20; x += width / 80) {
    const y = yBase + Math.sin(x * 0.006 + t * 0.22) * height * 0.05;
    if (x === -20) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.stroke();
  ctx.restore();
}

function drawText(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  text: CanvasText,
  elapsedSeconds: number,
  durationSeconds: number,
  templateId: TemplateId,
) {
  const hasAnyText = [text.title, text.subtitle, text.footer].some(
    (value) => value.trim().length > 0,
  );
  if (!hasAnyText) return;

  const color = textColors[text.color];
  const base = Math.min(width, height);
  const centerX = width / 2;
  const isVertical = height > width;
  const titleY = isVertical ? height * 0.43 : height * 0.42;
  const subtitleY = titleY + base * 0.145;
  const footerY = isVertical ? height * 0.79 : height * 0.78;
  const fade = templateId === "minimal-text"
    ? 0.78 + Math.sin(elapsedSeconds * 0.55) * 0.14
    : 1;

  ctx.save();
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.shadowColor = "rgba(0, 0, 0, 0.45)";
  ctx.shadowBlur = base * 0.025;
  ctx.fillStyle = withAlpha(color, fade);

  drawWrappedText(ctx, text.title, centerX, titleY, width * 0.84, base * 0.082, 1.08, 800);
  ctx.shadowBlur = base * 0.015;
  ctx.fillStyle = withAlpha(color, fade * 0.9);
  drawWrappedText(ctx, text.subtitle, centerX, subtitleY, width * 0.78, base * 0.046, 1.18, 600);

  const footerAlpha = durationSeconds > 0 && elapsedSeconds > durationSeconds - 2
    ? Math.max(0.25, (durationSeconds - elapsedSeconds) / 2)
    : 0.78;
  ctx.fillStyle = withAlpha(color, footerAlpha * fade);
  drawWrappedText(ctx, text.footer, centerX, footerY, width * 0.78, base * 0.029, 1.22, 500);
  ctx.restore();
}

function drawWrappedText(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  maxWidth: number,
  fontSize: number,
  lineHeight: number,
  weight: number,
) {
  const paragraphs = text.split("\\n").map((line) => line.trim()).filter(Boolean);
  const lines = paragraphs.flatMap((paragraph) => wrapLine(ctx, paragraph, maxWidth, fontSize, weight));
  const totalHeight = (lines.length - 1) * fontSize * lineHeight;

  ctx.font = `${weight} ${fontSize}px Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Arial, sans-serif`;
  lines.forEach((line, index) => {
    ctx.fillText(line, x, y - totalHeight / 2 + index * fontSize * lineHeight);
  });
}

function wrapLine(
  ctx: CanvasRenderingContext2D,
  line: string,
  maxWidth: number,
  fontSize: number,
  weight: number,
) {
  ctx.font = `${weight} ${fontSize}px Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Arial, sans-serif`;
  const words = line.split(/\s+/);
  const lines: string[] = [];
  let current = "";

  words.forEach((word) => {
    const candidate = current ? `${current} ${word}` : word;
    if (ctx.measureText(candidate).width <= maxWidth || !current) {
      current = candidate;
      return;
    }
    lines.push(current);
    current = word;
  });

  if (current) lines.push(current);
  return lines;
}

function withAlpha(hex: string, alpha: number): string {
  const value = hex.replace("#", "");
  const r = parseInt(value.slice(0, 2), 16);
  const g = parseInt(value.slice(2, 4), 16);
  const b = parseInt(value.slice(4, 6), 16);

  return `rgba(${r}, ${g}, ${b}, ${Math.max(0, Math.min(1, alpha))})`;
}






