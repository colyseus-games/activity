# One game a week, inside Discord

The page Discord opens as an activity. It shows the game named in `docs/games.json`, from the folder of that name.

Setup in the Developer Portal, under Activities → URL Mappings:

| Prefix | Target |
|---|---|
| `/` | `colyseus-games.github.io/activity` |
| `/colyseus/{subdomain}` | `{subdomain}.colyseus.cloud` |

`pnpm install && pnpm build` rebuilds the page into `docs`, which GitHub Pages serves. The game folders are finished client builds from each week's repo.
