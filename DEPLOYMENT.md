# Deployment

The live site runs at [noahfinney.com](https://noahfinney.com), including `www.noahfinney.com`.

- **Docker** builds and runs the portfolio.
- **Caddy** serves the static files inside the container.
- **Traefik** handles public routing and HTTPS.
- **GitHub Actions** deploys pushes to `main` through a self-hosted Linux runner with the `portfolio` label.

My production setup uses the `homelab` Docker network and Traefik's `namecheaptls` certificate resolver. The [README](README.md#run-with-docker) covers running the portfolio container locally.

Manual deployment from the repository checkout on the host:

```bash
docker compose --project-name portfolio up -d --build --wait --wait-timeout 90
```

The workflow waits for the container health check and checks local routing. Rollbacks are handled by reverting the relevant commit on `main`, which triggers another deployment.

## Private analytics

GoatCounter runs alongside the portfolio with its SQLite database in the
`goatcounter-data` named volume. It has no Traefik router, is not on the `homelab`
network, and binds its dashboard only to `127.0.0.1:8081` on the host.
The portfolio's Caddy forwards only the exact `/count` and `/count.js` paths to
GoatCounter over a separate Docker network. All other paths remain portfolio
routes. The browser loads the locally served script only on the live domain.
Dialog opens, link clicks, section navigation and CV download clicks are recorded
as named events, separately from pageviews. CV events record the download action,
not confirmation that the file was saved. Event names exclude link query strings
and fragments, apart from the section names used for navigation events.
