import type { CanvasText, GeneratedVideo, TemplateId, VideoFormat } from "../types";
import { renderFrame } from "./animationTemplates";
import { timestampForFilename } from "./formatTime";

type GenerateVideoOptions = {
  audioBlob: Blob;
  durationSeconds: number;
  format: VideoFormat;
  templateId: TemplateId;
  text: CanvasText;
};

type CapturableAudioElement = HTMLAudioElement & {
  captureStream?: () => MediaStream;
  mozCaptureStream?: () => MediaStream;
};

export async function generateVideo({
  audioBlob,
  durationSeconds,
  format,
  templateId,
  text,
}: GenerateVideoOptions): Promise<GeneratedVideo> {
  if (!("MediaRecorder" in window)) {
    throw new Error("MediaRecorder is not supported in this browser.");
  }

  const canvas = document.createElement("canvas");
  canvas.width = format.width;
  canvas.height = format.height;

  if (!canvas.captureStream) {
    throw new Error("Canvas captureStream is not supported in this browser.");
  }

  const audioUrl = URL.createObjectURL(audioBlob);
  const audio = new Audio(audioUrl) as CapturableAudioElement;
  audio.preload = "auto";

  await waitForAudioMetadata(audio);

  const captureAudioStream = audio.captureStream ?? audio.mozCaptureStream;
  if (!captureAudioStream) {
    URL.revokeObjectURL(audioUrl);
    throw new Error("Audio captureStream is not supported in this browser.");
  }

  const canvasStream = canvas.captureStream(30);
  const audioStream = captureAudioStream.call(audio);
  const tracks = [
    ...canvasStream.getVideoTracks(),
    ...audioStream.getAudioTracks(),
  ];
  const mixedStream = new MediaStream(tracks);
  const mimeType = pickMimeType();
  const recorder = new MediaRecorder(
    mixedStream,
    mimeType ? { mimeType } : undefined,
  );
  const chunks: BlobPart[] = [];

  recorder.ondataavailable = (event) => {
    if (event.data.size > 0) chunks.push(event.data);
  };

  const startedAt = performance.now();
  let frameId = 0;
  const draw = () => {
    const elapsedSeconds = (performance.now() - startedAt) / 1000;
    renderFrame({
      canvas,
      templateId,
      text,
      elapsedSeconds,
      durationSeconds,
      format,
    });
    frameId = window.requestAnimationFrame(draw);
  };

  draw();

  const recordingDone = new Promise<void>((resolve, reject) => {
    recorder.onerror = () => reject(new Error("Video recording failed."));
    recorder.onstop = () => resolve();
  });

  recorder.start(250);
  await audio.play();

  await new Promise<void>((resolve) => {
    const maxDurationMs = Math.max(1000, durationSeconds * 1000 + 800);
    const timeout = window.setTimeout(resolve, maxDurationMs);
    audio.onended = () => {
      window.clearTimeout(timeout);
      resolve();
    };
  });

  window.cancelAnimationFrame(frameId);
  if (recorder.state !== "inactive") recorder.stop();
  await recordingDone;

  tracks.forEach((track) => track.stop());
  URL.revokeObjectURL(audioUrl);

  const blob = new Blob(chunks, { type: mimeType || "video/webm" });
  const url = URL.createObjectURL(blob);
  const filename = `voice-video-${timestampForFilename()}.webm`;

  return { blob, url, filename };
}

function pickMimeType(): string {
  const candidates = [
    "video/webm;codecs=vp9,opus",
    "video/webm;codecs=vp8,opus",
    "video/webm",
  ];

  return candidates.find((type) => MediaRecorder.isTypeSupported(type)) ?? "";
}

function waitForAudioMetadata(audio: HTMLAudioElement): Promise<void> {
  return new Promise((resolve, reject) => {
    if (Number.isFinite(audio.duration) && audio.duration > 0) {
      resolve();
      return;
    }

    audio.onloadedmetadata = () => resolve();
    audio.onerror = () => reject(new Error("Could not read recorded audio."));
  });
}
