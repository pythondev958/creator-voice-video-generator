import { useEffect, useRef, useState } from "react";
import { formatTime } from "../utils/formatTime";

type AudioRecorderProps = {
  audioUrl: string | null;
  durationSeconds: number;
  onRecordingComplete: (blob: Blob, url: string, durationSeconds: number) => void;
  onReset: () => void;
  onError: (message: string) => void;
};

export function AudioRecorder({
  audioUrl,
  durationSeconds,
  onRecordingComplete,
  onReset,
  onError,
}: AudioRecorderProps) {
  const [isRecording, setIsRecording] = useState(false);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const chunksRef = useRef<BlobPart[]>([]);
  const startedAtRef = useRef(0);

  useEffect(() => {
    if (!isRecording) return;

    const timer = window.setInterval(() => {
      setElapsedSeconds((Date.now() - startedAtRef.current) / 1000);
    }, 250);

    return () => window.clearInterval(timer);
  }, [isRecording]);

  useEffect(() => {
    return () => {
      streamRef.current?.getTracks().forEach((track) => track.stop());
    };
  }, []);

  const startRecording = async () => {
    try {
      if (!navigator.mediaDevices?.getUserMedia) {
        throw new Error("Microphone recording is not supported in this browser.");
      }
      if (!("MediaRecorder" in window)) {
        throw new Error("MediaRecorder is not supported in this browser.");
      }

      onReset();
      chunksRef.current = [];
      setElapsedSeconds(0);

      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;
      const recorder = new MediaRecorder(stream);
      mediaRecorderRef.current = recorder;
      startedAtRef.current = Date.now();

      recorder.ondataavailable = (event) => {
        if (event.data.size > 0) chunksRef.current.push(event.data);
      };

      recorder.onstop = () => {
        const blob = new Blob(chunksRef.current, {
          type: recorder.mimeType || "audio/webm",
        });
        const url = URL.createObjectURL(blob);
        const duration = Math.max(1, (Date.now() - startedAtRef.current) / 1000);
        onRecordingComplete(blob, url, duration);
        stream.getTracks().forEach((track) => track.stop());
        streamRef.current = null;
      };

      recorder.start(250);
      setIsRecording(true);
    } catch (error) {
      const message =
        error instanceof Error
          ? error.message
          : "Could not access the microphone.";
      onError(message);
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current?.state === "recording") {
      mediaRecorderRef.current.stop();
    }
    setIsRecording(false);
  };

  const reRecord = () => {
    if (isRecording) stopRecording();
    setElapsedSeconds(0);
    onReset();
  };

  return (
    <section className="panel-section">
      <div className="section-heading">
        <span>01</span>
        <h2>Audio recorder</h2>
      </div>

      <div className="recorder-status">
        <div>
          <p className="label">Status</p>
          <strong>{isRecording ? "Recording" : audioUrl ? "Recorded" : "Ready"}</strong>
        </div>
        <div className={isRecording ? "pulse-dot active" : "pulse-dot"} />
      </div>

      <div className="timer-display">
        {formatTime(isRecording ? elapsedSeconds : durationSeconds)}
      </div>

      <div className="button-row">
        <button className="primary-button" onClick={startRecording} disabled={isRecording}>
          Start recording
        </button>
        <button className="secondary-button" onClick={stopRecording} disabled={!isRecording}>
          Stop
        </button>
        <button className="ghost-button" onClick={reRecord} disabled={!audioUrl && !isRecording}>
          Re-record
        </button>
      </div>

      {audioUrl && (
        <audio className="audio-preview" src={audioUrl} controls preload="metadata" />
      )}
    </section>
  );
}
