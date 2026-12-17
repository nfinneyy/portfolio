# Deployment

The live site runs at [noahfinney.com](https://noahfinney.com), including `www.noahfinney.com`.

- **Docker** builds and runs the portfolio.
- **Caddy** serves the static files inside the container.
- **Traefik** handles public routing and HTTPS.
- **GitHub Actions** deploys pushes to `main` through a self-hosted Linux runner with the `portfolio` label.

The Compose file expects an existing `homelab` Docker network and a Traefik instance with the `namecheaptls` certificate resolver. These are specific to the production host; local Docker instructions are in the [README](README.md#run-with-docker).

To redeploy manually from the repository checkout on the host:

```bash
docker compose --project-name portfolio up -d --build --wait --wait-timeout 90
```

The workflow waits for the container health check and checks local routing. To roll back, revert the relevant commit on `main` and push. Automatic rollback is not configured.
