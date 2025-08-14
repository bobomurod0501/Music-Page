const tabs = document.querySelectorAll(".tab");
const playPauseBtn = document.getElementById("playIcon");

tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    tabs.forEach((t) => t.classList.remove("active"));
    tab.classList.add("active");
  });
});
let isPlaying = false;

playPauseBtn.addEventListener("click", () => {
  if (isPlaying) {
    playPauseBtn.innerHTML = '<i class="fas fa-play"></i>';
  } else {
    playPauseBtn.innerHTML = '<i class="fas fa-pause"></i>';
  }
  isPlaying = !isPlaying;
});