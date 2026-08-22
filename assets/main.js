// ===== Playlist data =====
// To add your real playlists: replace the "url" below with your actual YouTube playlist URLs.
// You can find them at https://www.youtube.com/@geographybykanchansingh6247/playlists
const PLAYLISTS = [
  {
    title: "Physical Geography — Fundamentals",
    desc: "Geomorphology, landforms, plate tectonics, and earth's interior — the physical systems that shape our planet.",
    emoji: "🌋",
    videoCount: "Playlist",
    url: "https://www.youtube.com/@geographybykanchansingh6247/playlists"
  },
  {
    title: "Climatology & Oceanography",
    desc: "Atmosphere, climate, weather systems, ocean currents, and coral reefs — understanding the air and water that make life possible.",
    emoji: "🌤️",
    videoCount: "Playlist",
    url: "https://www.youtube.com/@geographybykanchansingh6247/playlists"
  },
  {
    title: "Human Geography",
    desc: "Population, migration, settlements, and economic activities — how people shape, and are shaped by, place.",
    emoji: "🌍",
    videoCount: "Playlist",
    url: "https://www.youtube.com/@geographybykanchansingh6247/playlists"
  },
  {
    title: "Indian Geography",
    desc: "India's physiography, drainage, climate, soils, vegetation, and natural resources — structured for CBSE and competitive exam prep.",
    emoji: "🇮🇳",
    videoCount: "Playlist",
    url: "https://www.youtube.com/@geographybykanchansingh6247/playlists"
  },
  {
    title: "Map Reading & Mapping Skills",
    desc: "How to read, interpret, and draw maps — scales, projections, contours, and thematic mapping techniques.",
    emoji: "🗺️",
    videoCount: "Playlist",
    url: "https://www.youtube.com/@geographybykanchansingh6247/playlists"
  },
  {
    title: "World Geography — Continents & Regions",
    desc: "Region-by-region tour of the world — physical features, climate, and economic highlights of each continent and major region.",
    emoji: "🌎",
    videoCount: "Playlist",
    url: "https://www.youtube.com/@geographybykanchansingh6247/playlists"
  }
];

// ===== Render a playlist card =====
function renderPlaylistCard(p) {
  return `
    <a href="${p.url}" target="_blank" rel="noopener" class="playlist-card">
      <div class="playlist-thumb">
        <span class="playlist-thumb-emoji">${p.emoji}</span>
        <span class="playlist-badge">${p.videoCount}</span>
        <div class="playlist-play">
          <svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
        </div>
      </div>
      <div class="playlist-body">
        <h3>${p.title}</h3>
        <p>${p.desc}</p>
        <span class="playlist-link">Watch playlist →</span>
      </div>
    </a>
  `;
}

// ===== Nav toggle (mobile) =====
(function() {
  var toggle = document.getElementById('navToggle');
  var nav = document.querySelector('.site-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function() {
      nav.classList.toggle('open');
      toggle.classList.toggle('active');
    });
  }
})();

// ===== Year in footer =====
(function() {
  var y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();
})();
