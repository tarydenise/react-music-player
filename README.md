# Overview

As a software engineer, I wanted to strengthen my understanding of modern web application frameworks and how they handle dynamic, interactive user interfaces. For this project, I built a music player web app using React. The app allows users to browse a library of tracks, select a song, and control playback through a clean, responsive interface.

To run the app locally, open a terminal in the project folder and start the development server:

Code

```
npm start
```

Then open the app in your browser at:

Code

```
http://localhost:3000
```

My purpose in writing this software was to learn how React manages state, routing, and component‑based UI updates. I also wanted to practice building multiple dynamic pages and handling user interactions in a single‑page application.

[Software Demo Video](https://youtube.link.goes.here/?utm_source=copilot.com "youtube.link.goes.here")

# Web Pages

### **Now Playing Page (** `/`**)**

This page displays the currently selected track, including its title, artist, and duration.
It includes interactive controls:

* Play / Pause
* Next track
* Previous track

The content updates dynamically based on user actions and React state.

### **Library Page (** `/library`**)**

This page shows a dynamically generated list of all available tracks.
Users can:

* Click a track to load it into the player
* See which track is currently active
* Navigate back to Now Playing

### **About Page (** `/about`**)**

This page fulfills the stretch challenge by serving as a  **third dynamically generated page** .
It displays:

* The total number of tracks in the library
* The current date
* A description of the app’s purpose

Navigation between pages is handled through React Router links in the top navigation bar.

# Development Environment

### **Tools Used**

* Visual Studio Code
* Node.js & npm
* React development server
* Git & GitHub

### **Languages & Libraries**

* JavaScript (ES6+)
* React
* React Router
* CSS

# Useful Websites

* [React Documentation](https://react.dev/?utm_source=copilot.com "react.dev")
* [React Router Documentation](https://reactrouter.com/?utm_source=copilot.com "reactrouter.com")
* MDN JavaScript Reference [(developer.mozilla.org in Bing)](https://www.bing.com/search?q=%22https%3A%2F%2Fdeveloper.mozilla.org%2Fen-US%2Fdocs%2FWeb%2FJavaScript%22&utm_source=copilot.com "www.bing.com")
* W3Schools HTML Audio [(w3schools.com in Bing)](https://www.bing.com/search?q=%22https%3A%2F%2Fwww.w3schools.com%2Ftags%2Ftag_audio.asp%22&utm_source=copilot.com "www.bing.com")

# Future Work

* Add playlists or favorites
* Add a progress bar and scrubbing
* Add volume control
* Integrate a real database (e.g., Firebase)
* Add animations and transitions
