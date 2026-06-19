import { useEffect, useRef } from "react";
import type { CanvasText, TemplateId, VideoFormat } from "../types";
import { renderFrame } from "../utils/animationTemplates";

type CanvasPreviewProps = {
  format: VideoFormat;
  templateId: TemplateId;
  text: CanvasText;
  durationSeconds: number;
};

export function CanvasPreview({
  format,
  templateId,
  text,
  durationSeconds,
}: CanvasPreviewProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    let frameId = 0;
    const startedAt = performance.now();

    const draw = () => {
      renderFrame({
        canvas,
        templateId,
        text,
        elapsedSeconds: (performance.now() - startedAt) / 1000,
        durationSeconds,
        format,
      });
      frameId = window.requestAnimationFrame(draw);
    };

    draw();
    return () => window.cancelAnimationFrame(frameId);
  }, [format, templateId, text, durationSeconds]);

  return (
    <div className="canvas-frame">
      <canvas
        ref={canvasRef}
        width={format.width}
        height={format.height}
        aria-label="Animated video preview"
      />
    </div>
  );
}
