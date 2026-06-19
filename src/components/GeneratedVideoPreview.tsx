import type { GeneratedVideo } from "../types";

type GeneratedVideoPreviewProps = {
  video: GeneratedVideo | null;
  isGenerating: boolean;
  canGenerate: boolean;
  onGenerate: () => void;
};

export function GeneratedVideoPreview({
  video,
  isGenerating,
  canGenerate,
  onGenerate,
}: GeneratedVideoPreviewProps) {
  return (
    <section className="generate-panel">
      <div>
        <p className="label">Export</p>
        <h2>Generate video</h2>
        <p>
          The recorded voice and canvas animation are combined locally into a
          downloadable WebM file.
        </p>
      </div>

      <button
        className="primary-button wide"
        onClick={onGenerate}
        disabled={!canGenerate || isGenerating}
      >
        {isGenerating ? "Generating..." : "Generate video"}
      </button>

      {video && (
        <div className="video-result">
          <video src={video.url} controls playsInline />
          <a className="download-button" href={video.url} download={video.filename}>
            Download Video
          </a>
          <small>{video.filename}</small>
        </div>
      )}
    </section>
  );
}
