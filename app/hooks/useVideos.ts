"use client";
import { useState, useEffect } from "react";

export type Video = {
  id: string;
  name: string;
  description: string;
  url: string;
};

export function useVideos() {
  const [videos, setVideos] = useState<Video[]>([]);
  const [selected, setSelected] = useState<Video | null>(null);

  // Load from localStorage on mount
  useEffect(() => {
    try {
      const storedVideos = localStorage.getItem("videos");
      const storedSelected = localStorage.getItem("selectedVideo");

      if (storedVideos) {
        const parsed: Video[] = JSON.parse(storedVideos);
        setVideos(parsed);

        if (storedSelected) {
          const found = parsed.find((v) => v.id === storedSelected) || null;
          setSelected(found);
        }
      }
    } catch (err) {
      console.error("Failed to load videos", err);
    }
  }, []);

  // Save videos
  useEffect(() => {
    localStorage.setItem("videos", JSON.stringify(videos));
  }, [videos]);

  // Save selected
  useEffect(() => {
    if (selected) {
      localStorage.setItem("selectedVideo", selected.id);
    } else {
      localStorage.removeItem("selectedVideo");
    }
  }, [selected]);

  const addVideo = (video: Omit<Video, "id">) => {
    const newVideo = { ...video, id: Date.now().toString() };
    setVideos((prev) => [...prev, newVideo]);
  };

  const deleteVideo = (id: string) => {
    setVideos((prev) => prev.filter((v) => v.id !== id));
    if (selected?.id === id) {
      setSelected(null);
      localStorage.removeItem("selectedVideo");
    }
  };

  const selectVideo = (id: string) => {
    const video = videos.find((v) => v.id === id) || null;
    setSelected(video);
  };

  const clearAll = () => {
    setVideos([]);
    setSelected(null);
    localStorage.removeItem("videos");
    localStorage.removeItem("selectedVideo");
  };

  return { videos, selected, addVideo, deleteVideo, selectVideo, clearAll };
}
