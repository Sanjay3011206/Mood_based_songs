let songs = [
  { mood: "happy", title: "Happy - Pharrell Williams", video: "https://www.youtube.com/embed/ZbZSe6N_BXs" },
  { mood: "happy", title: "Can't Stop the Feeling", video: "https://www.youtube.com/embed/ru0K8uYEZWw" },

  { mood: "sad", title: "Let Her Go", video: "https://www.youtube.com/embed/RBumgq5yVrA" },
  { mood: "sad", title: "Someone Like You", video: "https://www.youtube.com/embed/hLQl3WQQoQ0" },

  { mood: "focus", title: "Lo-fi Study Music", video: "https://www.youtube.com/embed/5qap5aO4i9A" },
  { mood: "focus", title: "Deep Focus Music", video: "https://www.youtube.com/embed/lFcSrYw-ARY" }
];

function showSongs(mood) {
  let filteredSongs = songs.filter(song => song.mood === mood);

  let html = `<h2>${mood.toUpperCase()} SONGS</h2>`;

  filteredSongs.forEach(song => {
    html += `<div class="song" onclick="playSong('${song.video}')">${song.title}</div>`;
  });

  document.getElementById("songs").innerHTML = html;
}

function playSong(video) {
  document.getElementById("player").innerHTML =
    `<iframe width="300" height="200" src="${video}" frameborder="0" allowfullscreen></iframe>`;
}