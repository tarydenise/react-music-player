import React from "react";

function Library({ tracks, currentTrackIndex, onSelectTrack }) {
  return (
    <section className="library">
      <h2>Library</h2>
      <ul className="track-list">
        {tracks.map((track, index) => (
          <li
            key={track.id}
            className={
              index === currentTrackIndex ? "track-item active" : "track-item"
            }
            onClick={() => onSelectTrack(index)}
          >
            <div>
              <span className="track-title">{track.title}</span>
              <span className="track-artist">{track.artist}</span>
            </div>
            <span className="track-duration">{track.duration}</span>
          </li>
        ))}
      </ul>
      <p className="hint">Click a track to load it into Now Playing.</p>
    </section>
  );
}

export default Library;
