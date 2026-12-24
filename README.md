# One game a week, inside Discord

The page Discord opens as an activity. It shows the build named in `docs/games.json`, from the folder of that name. After every publish, Valeryia starts the `show` workflow, which updates both.

Setup in the Developer Portal, under Activities → URL Mappings:

| Prefix | Target |
|---|---|
| `/` | `colyseus-games.github.io/activity` |
| `/colyseus/{subdomain}` | `{subdomain}.colyseus.cloud` |

`pnpm install && pnpm build` rebuilds the page into `docs`, which GitHub Pages serves. The game folders are finished client builds from each week's repo.
