// ===================================================
// XABI.BIO — UI interactions
// ===================================================

(function () {
  "use strict";

  const enterOverlay = document.getElementById("enterOverlay");
  const enterBtn = document.getElementById("enterBtn");
  const toast = document.getElementById("welcomeToast");

  const audio = document.getElementById("audio");
  const player = document.getElementById("player");
  const playBtn = document.getElementById("playBtn");
  const muteBtn = document.getElementById("muteBtn");
  const playerTrack = document.getElementById("playerTrack");
  const playerProgress = document.getElementById("playerProgress");
  const curTimeEl = document.getElementById("curTime");
  const durTimeEl = document.getElementById("durTime");

  function formatTime(sec) {
    if (!isFinite(sec) || isNaN(sec)) return "0:00";
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60)
      .toString()
      .padStart(2, "0");
    return m + ":" + s;
  }

  function showToast() {
    toast.classList.add("is-shown");
    setTimeout(() => {
      toast.classList.remove("is-shown");
    }, 3200);
  }

  function tryAutoplay() {
    // Browsers usually require a user gesture before audio can play.
    // The "enter" click is that gesture, so we attempt playback here.
    const playPromise = audio.play();
    if (playPromise && typeof playPromise.then === "function") {
      playPromise
        .then(() => {
          player.classList.add("is-playing");
          setPlayIcon(true);
        })
        .catch(() => {
          // If the file isn't there yet, or the browser still blocks it,
          // stay quiet. The user can still hit play manually.
          player.classList.remove("is-playing");
          setPlayIcon(false);
        });
    }
  }

  function setPlayIcon(isPlaying) {
    const iconPlay = playBtn.querySelector(".icon--play");
    const iconPause = playBtn.querySelector(".icon--pause");
    if (isPlaying) {
      iconPlay.style.display = "none";
      iconPause.style.display = "";
    } else {
      iconPlay.style.display = "";
      iconPause.style.display = "none";
    }
  }

  function enterSite() {
    enterOverlay.classList.add("is-hidden");
    showToast();
    tryAutoplay();
  }

  enterBtn.addEventListener("click", enterSite);

  // Music player controls
  playBtn.addEventListener("click", () => {
    if (audio.paused) {
      audio.play().catch(() => {});
    } else {
      audio.pause();
    }
  });

  audio.addEventListener("play", () => {
    player.classList.add("is-playing");
    setPlayIcon(true);
  });

  audio.addEventListener("pause", () => {
    player.classList.remove("is-playing");
    setPlayIcon(false);
  });

  audio.addEventListener("loadedmetadata", () => {
    durTimeEl.textContent = formatTime(audio.duration);
  });

  audio.addEventListener("timeupdate", () => {
    curTimeEl.textContent = formatTime(audio.currentTime);
    if (audio.duration) {
      const pct = (audio.currentTime / audio.duration) * 100;
      playerProgress.style.width = pct + "%";
    }
  });

  audio.addEventListener("error", () => {
    // song.mp3 hasn't been added yet, quietly reset the controls.
    player.classList.remove("is-playing");
    setPlayIcon(false);
  });

  if (playerTrack) {
    playerTrack.addEventListener("click", (e) => {
      const rect = playerTrack.getBoundingClientRect();
      const ratio = (e.clientX - rect.left) / rect.width;
      if (audio.duration) {
        audio.currentTime = ratio * audio.duration;
      }
    });
  }

  let isMuted = false;
  muteBtn.addEventListener("click", () => {
    isMuted = !isMuted;
    audio.muted = isMuted;
    const iconVol = muteBtn.querySelector(".icon--vol");
    const iconMute = muteBtn.querySelector(".icon--mute");
    if (isMuted) {
      iconVol.style.display = "none";
      iconMute.style.display = "";
    } else {
      iconVol.style.display = "";
      iconMute.style.display = "none";
    }
  });

  // In case the user presses Enter/Space while the enter button is focused
  enterBtn.addEventListener("keyup", (e) => {
    if (e.key === "Enter" || e.key === " ") enterSite();
  });
})();
