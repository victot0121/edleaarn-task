"use client";
import { Video } from "../hooks/useVideos";
import { FaPlay } from "react-icons/fa";
import { MdDeleteForever } from "react-icons/md";

export default function VideoList({
  videos,
  selectVideo,
  deleteVideo,
}: {
  videos: Video[];
  selectVideo: (id: string) => void;
  deleteVideo: (id: string) => void;
}) {
  if (videos.length === 0) {
    return <p className="text-gray-500">No videos added yet.</p>;
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {videos.map((video) => (
        <div
          key={video.id}
          className="rounded-xl border bg-white p-4 shadow-md"
        >
          <h3 className="font-semibold">{video.name}</h3>
          <p className="text-sm text-gray-600">{video.description}</p>
          <div className="mt-3 flex justify-between">
            <button
              onClick={() => selectVideo(video.id)}
              className="rounded-md bg-green-400 px-3 py-1 text-white hover:bg-green-500"
            >
              <FaPlay size={20} />
            </button>
            <button
              onClick={() => deleteVideo(video.id)}
              className="rounded-md bg-red-400 px-3 py-1 text-white hover:bg-red-500"
            >
              <MdDeleteForever size={20} />
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
