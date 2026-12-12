const params = new URLSearchParams(location.search);
const station = window.SIGNAL_STATIONS.find(item => item.id === params.get("id"));
const audio = document.getElementById("station-audio");
const playButton = document.getElementById("play-button");
const glyph = document.getElementById("play-glyph");
const status = document.getElementById("player-status");

if (!station) {
  document.getElementById("station-detail").innerHTML = '<div class="not-found"><div class="eyebrow">SIGNAL NOT FOUND</div><h1>This frequency is out of range.</h1><p>The station may have moved, or the address may be incorrect.</p><a class="button button-primary" href="index.html#stations">Back to discovery →</a></div>';
  document.querySelector(".station-about").remove();
} else {
  document.title = `${station.name} — AFTERHOURS//SIGNAL`;
  document.getElementById("station-name").textContent = station.name;
  document.getElementById("station-genre").textContent = station.genre;
  document.getElementById("station-region").textContent = station.region;
  document.getElementById("station-description").textContent = station.tagline;
  document.getElementById("station-long-description").textContent = station.description;
  document.getElementById("station-host").textContent = station.host;
  document.getElementById("player-title").textContent = station.name;
  document.getElementById("detail-art").classList.add(`art-${station.color}`);
  document.querySelector("#detail-art > span").textContent = station.mark;
  document.getElementById("station-url").textContent = `SIGNAL ID / ${station.id.toUpperCase()}`;
  audio.src = station.stream;

  playButton.addEventListener("click", async () => {
    if (audio.paused) {
      status.textContent = "CONNECTING TO STREAM...";
      try { await audio.play(); }
      catch { status.textContent = "UNABLE TO CONNECT — TRY AGAIN"; }
    } else {
      audio.pause();
    }
  });
  audio.addEventListener("playing", () => {
    glyph.textContent = "Ⅱ";
    status.textContent = "ON AIR · RECEIVING AUDIO";
    playButton.setAttribute("aria-label", "Pause station");
  });
  audio.addEventListener("pause", () => {
    glyph.textContent = "▶";
    status.textContent = "STREAM PAUSED";
    playButton.setAttribute("aria-label", "Play station");
  });
  audio.addEventListener("waiting", () => status.textContent = "BUFFERING...");
  audio.addEventListener("error", () => status.textContent = "STREAM UNAVAILABLE · TRY LATER");
}