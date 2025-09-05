"use client";
import { useState } from "react";
import { IoIosAdd } from "react-icons/io";
import { IoAddCircleOutline } from "react-icons/io5";
export default function VideoForm({ addVideo }: { addVideo: (v: { name: string; description: string; url: string }) => void }) {
  const [name, setName] = useState("");
  const [desc, setDesc] = useState("");
  const [url, setUrl] = useState("");

  const isValidYouTubeUrl = (link: string) => {
    return (
      link.includes("youtube.com/watch?v=") ||
      link.includes("youtube.com/live/") ||
      link.includes("youtu.be/")
    );
  };


  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !desc || !isValidYouTubeUrl(url)) {
      alert("Please provide valid details and YouTube link");
      return;
    }
    addVideo({ name, description: desc, url });
    setName("");
    setDesc("");
    setUrl("");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="mb-6 w-full max-w-md rounded-xl bg-white p-6 shadow-md mx-auto mt-7"
    >
      <div className="mb-4 flex items-center justify-center gap-3">
        <h2 className="text-center text-xl font-semibold text-gray-800">
          Add New Video
        </h2>
        <IoIosAdd size={30} />
      </div>


      <input
        type="text"
        placeholder="Video Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        className="mb-3 w-full rounded-lg border border-gray-300 p-2 focus:border-gray-500 focus:ring focus:ring-gray-200"
      />

      <textarea
        placeholder="Description"
        value={desc}
        onChange={(e) => setDesc(e.target.value)}
        className="mb-3 w-full rounded-lg border border-gray-300 p-2 focus:border-gray-500 focus:ring focus:ring-gray-200"
      />

      <input
        type="url"
        placeholder="YouTube URL"
        value={url}
        onChange={(e) => setUrl(e.target.value)}
        className="mb-3 w-full rounded-lg border border-gray-300 p-2 focus:border-gray-500 focus:ring focus:ring-g-200"
      />

      <button
        type="submit"
        className="flex justify-center  mt-2 w-full rounded-lg bg-gray-600 py-2 text-white transition-colors hover:bg-gray-700 cursor-pointer"
      >
        Add Video <IoAddCircleOutline size={30} />
      </button>
    </form>
  );
}
