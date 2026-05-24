import React from "react";

function About({ trackCount }) {
  const today = new Date().toLocaleDateString();

  return (
    <section className="about">
      <h2>About This App</h2>
      <p>
        This React music player was built to practice web app frameworks and
        dynamic UI updates.
      </p>
      <p>
        Right now, the library contains <strong>{trackCount}</strong> tracks.
      </p>
      <p>Last opened on: {today}</p>
      <p>
        Try switching between <strong>Now Playing</strong> and{" "}
        <strong>Library</strong> to see how the app responds to your actions.
      </p>
    </section>
  );
}

export default About;
