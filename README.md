# AFTERHOURS//SIGNAL

An independent internet radio discovery network. Find your frequency.

**Status:** Early development · Phase 2 UI foundation  
**License:** MIT  
**Stack:** Vanilla HTML, CSS, and JavaScript

## Vision

AFTERHOURS//SIGNAL is a community-powered radio platform where people can create stations, build their own station identities, broadcast live or on a schedule, and help listeners discover independent radio.

The long-term product is intended to support:

- Public station discovery and listening
- User-created stations with custom identities and station pages
- Private stations, with public listings subject to approval
- Browser-based broadcasting and external DJ software
- Live shows, scheduled programming, and automated playlists
- A simple setup experience that does not require station owners to administer servers

## Current phase

Phase 1 is a static frontend prototype:

- Responsive landing page and station directory
- Search and genre filters
- Individual station pages
- Browser audio playback for compatible public stream URLs
- Sample station data in `stations.js`
- Artist discovery directory with searchable demo profiles
- Curated For You page connecting station and artist discovery
- Shared navigation across Discover, Stations, Artists, and For You

The artist and For You pages currently use static demo content. There is still no account system, private station access control, artist upload workflow, approval workflow, personalized recommendation engine, backend, chat, or broadcasting infrastructure.

## Run locally

No build tools or package manager are required. Open `index.html` in a modern browser. Audio playback requires an internet connection and a stream that permits browser playback.

## GitHub Pages

The frontend is designed for static hosting. In the repository, open **Settings → Pages**, choose **Deploy from a branch**, select `main` and `/(root)`, then save.

## Add a sample directory entry

Add a station object to `window.SIGNAL_STATIONS` in `stations.js`:

```js
{
  id: "your-station",
  name: "Your Station",
  tagline: "A short station tagline.",
  description: "A longer station description.",
  genre: "GENRE / STYLE",
  categories: ["ambient"],
  host: "Station owner",
  region: "YOUR REGION · ONLINE",
  stream: "https://your-stream.example/live",
  color: "violet",
  mark: "◌"
}
```

Only list streams and content you have permission to use. Public accessibility does not automatically grant permission to rebroadcast or redistribute a stream.

## Architecture principles

- Keep the public discovery frontend static and lightweight where practical.
- Keep audio delivery separate from the website frontend.
- Do not put secrets or private access rules in client-side JavaScript.
- Treat private stations, accounts, submissions, and approvals as backend features.
- Prefer open-source components and free-tier-compatible designs, while documenting limits honestly.

## Cost goal

The project aims to be usable without subscriptions or paid APIs. Static hosting may be available at no charge within provider limits, but audio bandwidth, always-on streaming, storage, and backend services have independent limits and may not remain free at scale. The project does not promise unlimited free infrastructure.

## Roadmap

1. **Discovery foundation:** station directory, artist discovery, curated For You experience, and station listening.
2. **Community:** accounts, combined listener/artist/station identities, private dashboards, public listing requests, and manual moderation.
3. **Broadcasting:** browser studio and external DJ software support.
4. **Programming:** scheduled shows, automated playlists, and live handoffs.
5. **Network:** following, richer discovery, and independent station sites.

## License

This project is licensed under the MIT License. See [LICENSE](LICENSE).
