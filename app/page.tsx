"use client";
import { useState } from "react";
import Hero from './components/Hero'
import VideoPlayer from "./components/VideoPlayer";
import VideoForm from "./components/VideoForm";
import VideoList from "./components/VideoList";
import ConfirmModal from "./components/ConfirmModal";
import Faq from './components/FAQ'
import Footer from './components/Footer'
import { useVideos } from "./hooks/useVideos";
import { IoLibraryOutline } from "react-icons/io5";
import { MdCastForEducation } from "react-icons/md";
import { MdDeleteForever } from "react-icons/md";


export default function HomePage() {
  const { videos, selected, addVideo, deleteVideo, selectVideo, clearAll } = useVideos();
  const [showModal, setShowModal] = useState(false);

  return (
    <main className="min-h-screen bg-gray-50">
      <Hero />
      <div className="flex items-center justify-center gap-3 mt-10 mb-5">
        <h1 className="text-center text-3xl font-bold text-gray-600">
          EdTech Learning Videos
        </h1>
        <MdCastForEducation size={35} />
      </div>


      <div className="mx-auto max-w-5xl">
        {/* Video Player */}
        <VideoPlayer video={selected} />

        {/* Add Video Form */}
        <VideoForm addVideo={addVideo} />

        {/* Video List Header */}
        <div className="mb-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <h2 className="text-xl font-semibold"> Video Library </h2>
            <IoLibraryOutline size={30} />
          </div>
          {videos.length > 0 && (
            <button
              onClick={() => setShowModal(true)}
              className="rounded-lg bg-red-500 px-4 py-2 text-white hover:bg-red-600"
            >
              <MdDeleteForever size={20} />
            </button>
          )}
        </div>

        {/* Video List */}
        <VideoList
          videos={videos}
          selectVideo={selectVideo}
          deleteVideo={deleteVideo}
        />
      </div>

      {/* Confirmation Modal */}
      <ConfirmModal
        isOpen={showModal}
        onConfirm={() => {
          clearAll();
          setShowModal(false);
        }}
        onCancel={() => setShowModal(false)}
      />
      <Faq />
      <Footer />
    </main>
  );
}
