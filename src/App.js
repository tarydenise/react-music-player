import React, { useState, useRef } from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import tracks from "./data/tracks";
import NowPlaying from "./pages/NowPlaying";
import Library from "./pages/Library";
import About from "./pages/About";
import "./App.css";

function App() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef(null);

  const currentTrack = tracks[currentTrackIndex];

  const handlePlayPause = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current.play();
      setIsPlaying(true);
    }
  };

  const handleSelectTrack = (index) => {
    setCurrentTrackIndex(index);
    setIsPlaying(true);
    setTimeout(() => {
      if (audioRef.current) {
        audioRef.current.play();
      }
    }, 0);
  };

  const handleNext = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % tracks.length);
    setIsPlaying(true);
    setTimeout(() => {
      if (audioRef.current) {
        audioRef.current.play();
      }
    }, 0);
  };

  const handlePrev = () => {
    setCurrentTrackIndex((prev) =>
      prev === 0 ? tracks.length - 1 : prev - 1
    );
    setIsPlaying(true);
    setTimeout(() => {
      if (audioRef.current) {
        audioRef.current.play();
      }
    }, 0);
  };

  return (
    <Router>
      <div className="app">
        <nav className="nav">
          <h1 className="logo">React Music Player</h1>
          <div className="nav-links">
            <Link to="/">Now Playing</Link>
            <Link to="/library">Library</Link>
            <Link to="/about">About</Link>
          </div>
        </nav>

        <main className="main">
          <Routes>
            <Route
              path="/"
              element={
                <NowPlaying
                  track={currentTrack}
                  isPlaying={isPlaying}
                  onPlayPause={handlePlayPause}
                  onNext={handleNext}
                  onPrev={handlePrev}
                  audioRef={audioRef}
                />
              }
            />
            <Route
              path="/library"
              element={
                <Library
                  tracks={tracks}
                  currentTrackIndex={currentTrackIndex}
                  onSelectTrack={handleSelectTrack}
                />
              }
            />
            <Route path="/about" element={<About trackCount={tracks.length} />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
