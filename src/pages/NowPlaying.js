import React from "react";

function NowPlaying({ track, isPlaying, onPlayPause, onNext, onPrev, audioRef }) {
  if (!track) return <p>No track selected.</p>;

  return (
    <section className="now-playing">
      <h2>Now Playing</h2>
      <p className="track-title">{track.title}</p>
      <p className="track-artist">{track.artist}</p>

      <audio ref={audioRef} src={track.src} />

      <div className="controls">
        <button onClick={onPrev}>⏮ Prev</button>
        <button onClick={onPlayPause}>{isPlaying ? "Pause" : "Play"}</button>
        <button onClick={onNext}>Next ⏭</button>
      </div>

      <p className="track-duration">Duration: {track.duration}</p>
    </section>
  );
}

export default NowPlaying;
