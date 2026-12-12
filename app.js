const grid = document.getElementById("station-grid");
const search = document.getElementById("search");
const filters = document.getElementById("filters");
const count = document.getElementById("station-count");
const empty = document.getElementById("empty-state");
let activeFilter = "all";

function stationCard(station) {
  const link = document.createElement("a");
  link.className = `station-card art-${station.color}`;
  link.href = `station.html?id=${encodeURIComponent(station.id)}`;
  link.innerHTML = `
    <div class="card-art"><span class="card-mark"></span><span class="card-frequency">SIGNAL / ${String(window.SIGNAL_STATIONS.indexOf(station) + 1).padStart(2, "0")}</span><span class="card-open">↗</span></div>
    <div class="card-content"><div class="card-kicker">${station.genre}</div><h3></h3><p></p><div class="card-bottom"><span>BY ${station.host.toUpperCase()}</span><span class="listen-link">TUNE IN →</span></div></div>`;
  link.querySelector("h3").textContent = station.name;
  link.querySelector(".card-content p").textContent = station.tagline;
  return link;
}

function render() {
  const term = search.value.trim().toLowerCase();
  const matches = window.SIGNAL_STATIONS.filter(station => {
    const text = `${station.name} ${station.tagline} ${station.description} ${station.genre} ${station.host}`.toLowerCase();
    return text.includes(term) && (activeFilter === "all" || station.categories.includes(activeFilter));
  });
  grid.replaceChildren(...matches.map(stationCard));
  count.textContent = String(matches.length).padStart(2, "0");
  empty.classList.toggle("hidden", matches.length > 0);
}
search.addEventListener("input", render);
filters.addEventListener("click", event => {
  const button = event.target.closest("[data-filter]");
  if (!button) return;
  activeFilter = button.dataset.filter;
  filters.querySelectorAll(".filter").forEach(item => item.classList.toggle("active", item === button));
  render();
});
render();