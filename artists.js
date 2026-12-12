const artists = [
  { name: "Nova Static", genre: "ELECTRONIC / SYNTH", location: "ONLINE", bio: "Glowing synth textures, restless rhythms, and late-night energy.", tags: ["electronic"], mark: "✳", tone: "violet" },
  { name: "Mira Sol", genre: "AMBIENT / EXPERIMENTAL", location: "ONLINE", bio: "Slow-moving sound worlds built from field recordings and soft electronics.", tags: ["ambient"], mark: "◌", tone: "blue" },
  { name: "Paper Satellites", genre: "INDIE / DREAM POP", location: "ONLINE", bio: "Hazy guitars, warm melodies, and songs that feel like distant memories.", tags: ["indie"], mark: "⌁", tone: "pink" },
  { name: "Afterimage", genre: "ELECTRONIC / AMBIENT", location: "ONLINE", bio: "Minimal electronic sketches and atmospheric loops for the in-between.", tags: ["electronic", "ambient"], mark: "◉", tone: "rose" }
];

const grid = document.getElementById("artist-grid");
const search = document.getElementById("artist-search");
const filters = document.getElementById("artist-filters");
const count = document.getElementById("artist-count");
const empty = document.getElementById("artist-empty");
let activeFilter = "all";

function artistCard(artist, index) {
  const card = document.createElement("article");
  card.className = `artist-card artist-${artist.tone}`;
  card.innerHTML = `<div class="artist-art"><span class="artist-index">SIGNAL ARTIST / ${String(index + 1).padStart(2, "0")}</span><span class="artist-mark">${artist.mark}</span><span class="artist-location">${artist.location}</span></div><div class="artist-content"><div class="card-kicker"></div><h3></h3><p></p><div class="artist-tags"></div><div class="artist-footer"><span>INDEPENDENT ARTIST</span><span>PROFILE PREVIEW</span></div></div>`;
  card.querySelector(".card-kicker").textContent = artist.genre;
  card.querySelector("h3").textContent = artist.name;
  card.querySelector(".artist-content p").textContent = artist.bio;
  const tagContainer = card.querySelector(".artist-tags");
  artist.tags.forEach(tag => {
    const chip = document.createElement("span");
    chip.textContent = tag;
    tagContainer.append(chip);
  });
  return card;
}

function renderArtists() {
  const term = search.value.trim().toLowerCase();
  const matches = artists.filter(artist => {
    const searchable = `${artist.name} ${artist.genre} ${artist.bio} ${artist.location}`.toLowerCase();
    return searchable.includes(term) && (activeFilter === "all" || artist.tags.includes(activeFilter));
  });
  grid.replaceChildren(...matches.map(artistCard));
  count.textContent = String(matches.length).padStart(2, "0");
  empty.classList.toggle("hidden", matches.length > 0);
}

search.addEventListener("input", renderArtists);
filters.addEventListener("click", event => {
  const button = event.target.closest("[data-filter]");
  if (!button) return;
  activeFilter = button.dataset.filter;
  filters.querySelectorAll(".filter").forEach(item => item.classList.toggle("active", item === button));
  renderArtists();
});
renderArtists();