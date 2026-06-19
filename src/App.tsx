import { useEffect, useMemo, useState } from "react";
import { AudioRecorder } from "./components/AudioRecorder";
import { CanvasPreview } from "./components/CanvasPreview";
import { GeneratedVideoPreview } from "./components/GeneratedVideoPreview";
import { TemplateSelector } from "./components/TemplateSelector";
import { TextControls } from "./components/TextControls";
import type {
  CanvasText,
  GeneratedVideo,
  TemplateId,
} from "./types";
import { generateVideo } from "./utils/videoGenerator";
import { mobileVideoFormat } from "./utils/animationTemplates";

const defaultText: CanvasText = {
  title: "Create Video Online",
  subtitle: "Record. Preview. Download.",
  footer: "Simple creator video tool",
  color: "white",
};

function App() {
  const [templateId, setTemplateId] = useState<TemplateId>("black-rings");
  const [canvasText, setCanvasText] = useState<CanvasText>(defaultText);
  const [audioBlob, setAudioBlob] = useState<Blob | null>(null);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [durationSeconds, setDurationSeconds] = useState(0);
  const [generatedVideo, setGeneratedVideo] = useState<GeneratedVideo | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const format = mobileVideoFormat;
  const support = useMemo(() => getBrowserSupport(), []);
  const canGenerate = Boolean(audioBlob) && support.isSupported;

  useEffect(() => {
    return () => {
      if (audioUrl) URL.revokeObjectURL(audioUrl);
      if (generatedVideo) URL.revokeObjectURL(generatedVideo.url);
    };
  }, [audioUrl, generatedVideo]);

  const clearGeneratedVideo = () => {
    if (generatedVideo) URL.revokeObjectURL(generatedVideo.url);
    setGeneratedVideo(null);
  };

  const handleRecordingComplete = (
    blob: Blob,
    url: string,
    recordingDuration: number,
  ) => {
    if (audioUrl) URL.revokeObjectURL(audioUrl);
    clearGeneratedVideo();
    setAudioBlob(blob);
    setAudioUrl(url);
    setDurationSeconds(recordingDuration);
    setError(null);
  };

  const resetAudio = () => {
    if (audioUrl) URL.revokeObjectURL(audioUrl);
    clearGeneratedVideo();
    setAudioBlob(null);
    setAudioUrl(null);
    setDurationSeconds(0);
    setError(null);
  };

  const handleGenerate = async () => {
    if (!audioBlob) {
      setError("Record audio before generating a video.");
      return;
    }

    try {
      setIsGenerating(true);
      setError(null);
      clearGeneratedVideo();
      const result = await generateVideo({
        audioBlob,
        durationSeconds,
        format,
        templateId,
        text: canvasText,
      });
      setGeneratedVideo(result);
    } catch (generateError) {
      const message =
        generateError instanceof Error
          ? generateError.message
          : "Could not generate the video.";
      setError(message);
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <main className="app-shell">
      <header className="app-header">
        <div>
          <p className="eyebrow">Browser-only creator tool</p>
          <h1>Creator Voice Video Generator</h1>
          <p className="header-copy">
            Record a voice note, choose a calm animated background, render text
            onto canvas, and download a video without a backend.
          </p>
        </div>
        <div className="privacy-note">
          Audio and video are processed locally in your browser. Nothing is
          uploaded or stored on a server.
        </div>
      </header>

      {!support.isSupported && (
        <div className="alert error">
          This browser is missing: {support.missing.join(", ")}. Latest desktop
          Chrome or Edge is recommended.
        </div>
      )}

      {error && <div className="alert error">{error}</div>}

      <div className="workspace">
        <aside className="control-panel">
          <AudioRecorder
            audioUrl={audioUrl}
            durationSeconds={durationSeconds}
            onRecordingComplete={handleRecordingComplete}
            onReset={resetAudio}
            onError={setError}
          />

          <TextControls text={canvasText} onChange={setCanvasText} />

          <TemplateSelector
            selectedTemplate={templateId}
            onChange={setTemplateId}
          />
        </aside>

        <section className="preview-panel">
          <div className="preview-header">
            <div>
              <p className="label">Live canvas preview</p>
              <h2>{format.label}</h2>
            </div>
            <span>
              {format.width} x {format.height}
            </span>
          </div>

          <CanvasPreview
            format={format}
            templateId={templateId}
            text={canvasText}
            durationSeconds={durationSeconds}
          />

          <GeneratedVideoPreview
            video={generatedVideo}
            isGenerating={isGenerating}
            canGenerate={canGenerate}
            onGenerate={handleGenerate}
          />
        </section>
      </div>
    </main>
  );
}

function getBrowserSupport() {
  const missing: string[] = [];

  if (!navigator.mediaDevices?.getUserMedia) missing.push("microphone capture");
  if (!("MediaRecorder" in window)) missing.push("MediaRecorder");
  if (!HTMLCanvasElement.prototype.captureStream) missing.push("canvas captureStream");

  const audio = document.createElement("audio") as HTMLAudioElement & {
    captureStream?: () => MediaStream;
    mozCaptureStream?: () => MediaStream;
  };
  if (!audio.captureStream && !audio.mozCaptureStream) {
    missing.push("audio captureStream");
  }

  return {
    isSupported: missing.length === 0,
    missing,
  };
}

export default App;

