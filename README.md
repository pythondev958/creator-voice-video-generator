# Creator Voice Video Generator

A privacy-first React + Vite + TypeScript web app for turning recorded voice audio into a simple animated creator video.

The app runs entirely in the browser. It records audio from the microphone, renders animated canvas backgrounds with editable text, combines the canvas stream with the recorded audio, and exports a downloadable `.webm` video.

## Features

- Browser-only audio recording with `MediaRecorder`
- Recording timer, audio preview, stop, and re-record controls
- Mobile-first vertical video format: `1080x1920`
- Canvas preview rendered at the real export dimensions
- Reusable animated templates:
  - Black Rings
  - Dark Blue Discipline
  - Green Recovery
  - Minimal Text
- Editable main title, subtitle, and footer text
- Configurable text color: white, light grey, soft gold, or light green
- Local video generation with `canvas.captureStream(30)`
- Generated video preview in the browser
- Direct `Download Video` button with timestamped `.webm` filename
- Static app suitable for Vercel

## Privacy

Audio and video are processed locally in your browser. Nothing is uploaded or stored on a server.

There is no backend, no database, and no server-side storage. The generated audio/video object URLs only exist in the current browser session.

## Run Locally

```bash
npm install
npm run dev
```

Then open the local Vite URL shown in your terminal.

## Build

```bash
npm run build
```

The production build is emitted to `dist/`.

## Deploy on Vercel

1. Push this project to a Git repository.
2. Import the repository in Vercel.
3. Use the default Vite settings:
   - Build command: `npm run build`
   - Output directory: `dist`
4. Deploy.

No environment variables or backend services are required.

## Browser Compatibility

Version 1 targets latest desktop Chrome and Edge.

The app depends on modern browser APIs:

- `navigator.mediaDevices.getUserMedia`
- `MediaRecorder`
- `HTMLCanvasElement.captureStream`
- `HTMLAudioElement.captureStream`

If a browser is missing one of these APIs, the UI shows a compatibility message.

## Future Improvements

- MP4 export using FFmpeg/WASM
- Subtitles/transcription
- Audio waveform preview
- Background music mixing
- Thumbnail generator
- Saved presets with `localStorage`

