"use client";
import { Video } from "../hooks/useVideos";

const getEmbedUrl = (url: string) => {
  try {
    const u = new URL(url);

    // Case: https://www.youtube.com/watch?v=VIDEO_ID
    if (u.searchParams.has("v")) {
      return `https://www.youtube.com/embed/${u.searchParams.get("v")}`;
    }

    // Case: https://youtu.be/VIDEO_ID
    if (u.hostname === "youtu.be") {
      const videoId = u.pathname.slice(1); // remove leading /
      return `https://www.youtube.com/embed/${videoId}`;
    }

    // Case: https://www.youtube.com/live/VIDEO_ID
    if (u.pathname.startsWith("/live/")) {
      const videoId = u.pathname.split("/live/")[1];
      return `https://www.youtube.com/embed/${videoId}`;
    }

    // Fallback: return original
    return url;
  } catch {
    return url;
  }
};

export default function VideoPlayer({ video }: { video: Video | null }) {
  if (!video) {
    return (
      <div className="mb-6 flex h-64 w-full items-center justify-center rounded-xl bg-gray-200 text-gray-600">
        Select a video to play
      </div>
    );
  }

  const embedUrl = getEmbedUrl(video.url);

  return (
    <div className="mb-6 overflow-hidden rounded-xl shadow-lg">
      <iframe
        width="100%"
        height="360"
        src={embedUrl}
        title={video.name}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        allowFullScreen
        className="rounded-t-xl"
      />
      <div className="p-4">
        <h2 className="text-lg font-semibold">{video.name}</h2>
        <p className="text-sm text-gray-600">{video.description}</p>
      </div>
    </div>
  );
}
