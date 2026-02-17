// index.js
let timeLeft = 1500; // 25 minutes
let timer;

function startTimer() {
  if (timer) return;

  timer = setInterval(() => {
    if (timeLeft <= 0) {
      clearInterval(timer);
      timer = null;
      return;
    }

    timeLeft--;

    let minutes = Math.floor(timeLeft / 60);
    let seconds = timeLeft % 60;

    document.getElementById("time").innerText =
      `${minutes}:${seconds < 10 ? "0" : ""}${seconds}`;
  }, 1000);
}

function resetTimer() {
  clearInterval(timer);
  timer = null;
  timeLeft = 1500;
  document.getElementById("time").innerText = "25:00";
}
function pauseTimer() {
    clearInterval(timer);
    timer = null;
}

function toggleMusic(button) {
  const bgMusic = document.getElementById("bgMusic");
  if (bgMusic.paused) {
    bgMusic.play();
    button.innerText = "Pause Music";
  } else {
    bgMusic.pause();
    button.innerText = "Play Music";
  }
}