let now_playing = document.querySelector(".now-playing");
let track_art = document.querySelector(".track-art");
let track_name = document.querySelector(".track-name");
let track_artist = document.querySelector(".track-artist");

let playpause_btn = document.querySelector(".playpause-track");
let next_btn = document.querySelector(".next-track");
let prev_btn = document.querySelector(".prev-track");

let seek_slider = document.querySelector(".seek_slider");
let volume_slider = document.querySelector(".volume_slider");
let curr_time = document.querySelector(".current-time");
let total_duration = document.querySelector(".total-duration");
let wave = document.getElementById("wave");
let randomIcon = document.querySelector(".fa-random");
let curr_track = document.createElement("audio");

let track_index = 0;
let isPlaying = false;
let isRandom = false;
let updateTimer;

const music_list = [
  {
    img: "images/1.jpg",
    name: "Mekanın Sahibi",
    artist: "Norm Ender",
    music: "music/1.mp3",
  },
  {
    img: "images/2.jpg",
    name: "Everybody Knows",
    artist: "Leonard Cohen",
    music: "music/2.mp3",
  },
  {
    img: "images/3.jpg",
    name: "Extreme Ways",
    artist: "Moby",
    music: "music/3.mp3",
  },
  {
    img: "images/4.jpg",
    name: "Butterflies",
    artist: "Sia",
    music: "music/4.mp3",
  },
  {
    img: "images/5.jpg",
    name: "The Final Victory",
    artist: "Haggard",
    music: "music/5.mp3",
  },
  {
    img: "images/6.jpg",
    name: "Genius ft.",
    artist: "LSD",
    music: "music/6.mp3",
  },
  {
    img: "images/7.jpg",
    name: "The Comeback Kid",
    artist: "Lindi Ortega",
    music: "music/7.mp3",
  },
  {
    img: "images/8.jpg",
    name: "Overdose",
    artist: "Grandson",
    music: "music/8.mp3",
  },
  {
    img: "images/9.jpg",
    name: "Rag'n'Bone Man",
    artist: "Human",
    music: "music/9.mp3",
  },
  {
    img: "images/10.jpg",
    name: "Iller Sonra",
    artist: "Orkhan Zeynalli",
    music: "music/İller Sonra.mp3",
  },
  {
    img: "images/11.jpg",
    name: "Neyim Var Ki",
    artist: "CEZA",
    music: "music/Neyim Var Ki.mp3",
  },
  {
    img: "images/12.jpg",
    name: "Unutulacak Dunler",
    artist: "Gazapizm",
    music: "music/Unutulacak Dunler.mp3",
  },
  {
    img: "images/13.jpg",
    name: "Boyuk Umidler",
    artist: "Orkhan Zeynalli",
    music: "music/Boyuk Umidler.mp3",
  },
];

loadTrack(track_index);

function loadTrack(track_index) {
  clearInterval(updateTimer);
  reset();

  curr_track.src = music_list[track_index].music;
  curr_track.load();

  track_art.style.backgroundImage = "url(" + music_list[track_index].img + ")";
  track_name.textContent = music_list[track_index].name;
  track_artist.textContent = music_list[track_index].artist;

  now_playing.textContent =
    "Playing music " + (track_index + 1) + " of " + music_list.length;

  applyRandomBackground();

  updateTimer = setInterval(setUpdate, 1000);
  curr_track.addEventListener("ended", nextTrack);
}

function reset() {
  curr_time.textContent = "00:00";
  total_duration.textContent = "00:00";
  seek_slider.value = 0;
}

function randomTrack() {
  isRandom ? pauseRandom() : playRandom();
}

function playRandom() {
  isRandom = true;
  randomIcon.classList.add("randomActive");
}

function pauseRandom() {
  isRandom = false;
  randomIcon.classList.remove("randomActive");
}

function repeatTrack() {
  let current_index = track_index;
  loadTrack(current_index);
  playTrack();
}

function playpauseTrack() {
  isPlaying ? pauseTrack() : playTrack();
}

function playTrack() {
  curr_track.play();
  isPlaying = true;
  track_art.classList.add("rotate");
  wave.classList.add("loader");
  playpause_btn.innerHTML = '<i class="fa fa-pause-circle fa-5x"></i>';
}

function pauseTrack() {
  curr_track.pause();
  isPlaying = false;
  track_art.classList.remove("rotate");
  wave.classList.remove("loader");
  playpause_btn.innerHTML = '<i class="fa fa-play-circle fa-5x"></i>';
}

function nextTrack() {
  if (track_index < music_list.length - 1 && isRandom === false) {
    track_index += 1;
  } else if (track_index < music_list.length - 1 && isRandom === true) {
    let random_index = Number.parseInt(Math.random() * music_list.length);
    track_index = random_index;
  } else {
    track_index = 0;
  }
  loadTrack(track_index);
  playTrack();
}

function prevTrack() {
  if (track_index > 0) {
    track_index -= 1;
  } else {
    track_index = music_list.length - 1;
  }
  loadTrack(track_index);
  playTrack();
}

function seekTo() {
  let seekTo = curr_track.duration * (seek_slider.value / 100);
  curr_track.currentTime = seekTo;
}

function setVolume() {
  curr_track.volume = volume_slider.value / 100;
}

function setUpdate() {
  let seekPosition = 0;
  if (!isNaN(curr_track.duration)) {
    seekPosition = curr_track.currentTime * (100 / curr_track.duration);
    seek_slider.value = seekPosition;

    let currentMinutes = Math.floor(curr_track.currentTime / 60);
    let currentSeconds = Math.floor(
      curr_track.currentTime - currentMinutes * 60
    );

    let durationMinutes = Math.floor(curr_track.duration / 60);
    let durationSeconds = Math.floor(
      curr_track.duration - durationMinutes * 60
    );

    if (currentSeconds < 10) {
      currentSeconds = "0" + currentSeconds;
    }
    if (durationSeconds < 10) {
      durationSeconds = "0" + durationSeconds;
    }
    if (currentMinutes < 10) {
      currentMinutes = "0" + currentMinutes;
    }
    if (durationMinutes < 10) {
      durationMinutes = "0" + durationMinutes;
    }

    curr_time.textContent = currentMinutes + ":" + currentSeconds;
    total_duration.textContent = durationMinutes + ":" + durationSeconds;
  }
}

function applyRandomBackground() {
  const randomColor1 = `rgb(${Math.floor(Math.random() * 256)}, ${Math.floor(
    Math.random() * 256
  )}, ${Math.floor(Math.random() * 256)})`;
  const randomColor2 = `rgb(${Math.floor(Math.random() * 256)}, ${Math.floor(
    Math.random() * 256
  )}, ${Math.floor(Math.random() * 256)})`;

  document.body.style.background = `linear-gradient(45deg, ${randomColor1}, ${randomColor2})`;
}
const gradients = [
  "linear-gradient(45deg, #ff9a9e, #fad0c4)",
  "linear-gradient(45deg, #a1c4fd, #c2e9fb)",
  "linear-gradient(45deg, #fbc2eb, #a6c1ee)",
  "linear-gradient(45deg, #ffecd2, #fcb69f)",
  "linear-gradient(45deg, #fddb92, #d1fdff)",
  "linear-gradient(45deg, #84fab0, #8fd3f4)",
  "linear-gradient(45deg, #fccb90, #d57eeb)",
  "linear-gradient(45deg, #e0c3fc, #8ec5fc)",
];

function changeStrokeGradients() {
  const strokes = document.querySelectorAll(".loader .stroke");
  strokes.forEach((stroke) => {
    const randomGradient =
      gradients[Math.floor(Math.random() * gradients.length)];
    stroke.style.backgroundImage = randomGradient;
    stroke.style.backgroundColor = "transparent";
  });
}
setInterval(changeStrokeGradients, 800);
