const stitch = document.getElementById('stitch');
const song = document.getElementById('song');
const cardContainer = document.getElementById('cardContainer');
const dice = document.getElementById('dice');

// 🎵 List lagu
const songs = [
  { name: "Sukacitaku", file: "sukacitaku.mp3" },
  { name: "God's Top Agent", file: "1.mp3" },
  { name: "Take It All Back", file: "2.mp3" }
];

// 🎬 List GIF dance
const gifs = Array.from({ length: 21 }, (_, i) => `dance${i + 1}.gif`);

let gifInterval;
let stopTimeout;

// 👉 Klik Stitch = mulai lagu random
stitch.addEventListener('click', () => {
  if (song.paused) {
    playRandomSong();
  }
});

function playRandomSong() {
  const randomSong = songs[Math.floor(Math.random() * songs.length)];
  song.src = randomSong.file;

  song.onerror = () => {
    spawnCard(`⚠️ Gagal memutar ${randomSong.name}, mencoba lagi...`);
    resetToDefault();
    setTimeout(playRandomSong, 1000);
  };

  song.oncanplaythrough = () => {
    const duration = song.duration;
    if (!duration || isNaN(duration) || duration <= 15) {
      spawnCard(`⚠️ Lagu ${randomSong.name} tidak valid, skip...`);
      resetToDefault();
      setTimeout(playRandomSong, 1000);
      return;
    }

    const startTime = Math.random() * (duration - 15);
    song.currentTime = startTime;
    song.play();

    startRandomGIFs();

    const stopTime = Math.min(duration, startTime + 10 + Math.random() * (duration - startTime - 10));
    const stopDelay = (stopTime - startTime) * 1000;

    clearTimeout(stopTimeout);
    stopTimeout = setTimeout(() => {
      song.pause();
      stopRandomGIFs();
      stitch.src = "end.jpg";
      spawnCard(`🎵 Lagu "${randomSong.name}" sudah berhenti!`);
    }, stopDelay);
  };
}

function startRandomGIFs() {
  stitch.src = gifs[Math.floor(Math.random() * gifs.length)];
  gifInterval = setInterval(() => {
    const randomGif = gifs[Math.floor(Math.random() * gifs.length)];
    stitch.style.opacity = 0;
    setTimeout(() => {
      stitch.src = randomGif;
      stitch.style.opacity = 1;
    }, 150);
  }, 1000 + Math.random() * 1000);
}

function stopRandomGIFs() {
  clearInterval(gifInterval);
}

function resetToDefault() {
  stopRandomGIFs();
  clearTimeout(stopTimeout);
  stitch.src = "stitch.jpg";
  song.pause();
  song.currentTime = 0;
}

function spawnCard(message) {
  const card = document.createElement('div');
  card.classList.add('card');
  card.textContent = message;
  cardContainer.appendChild(card);
  setTimeout(() => card.remove(), 5000);
}

// 🎲 Fitur DICE (versi cepat 1 detik)
const diceFaces = ["⬅️", "➡️", "⬅️", "➡️", "💙", "💙"];

dice.addEventListener('click', () => {
  dice.classList.add('spin');
  dice.textContent = "🎲";

  let spinTime = 0;
  const spinInterval = setInterval(() => {
    dice.textContent = diceFaces[Math.floor(Math.random() * diceFaces.length)];
    spinTime += 100;
  }, 100);

  setTimeout(() => {
    clearInterval(spinInterval);
    dice.classList.remove('spin');
    const result = diceFaces[Math.floor(Math.random() * diceFaces.length)];
    dice.textContent = result;
    spawnCard(`🎲 Dadu menunjukkan: ${result === "💙" ? "Stitch!" : result === "⬅️" ? "Left" : "Right"}`);
  }, 1000);
});
