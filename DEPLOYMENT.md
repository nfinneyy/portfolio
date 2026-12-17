# Portfolio deployment

Production: https://noahfinney.com (also serves www.noahfinney.com).

## Architecture

The site is built into a Docker image and served by Caddy. Traefik provides routing and HTTPS through the external Docker network `homelab`.

The Compose file defaults to the `namecheaptls` certificate resolver. The existing host uses TLS-ALPN-01, so inbound port 443 must reach Traefik. DNS for both site names must resolve to the host. Port 80 must also reach Traefik for its HTTP-to-HTTPS redirect to apply.

Hostnames and resolver can be overridden with `TRAEFIK_HOST`, `TRAEFIK_WWW_HOST` and `TRAEFIK_CERT_RESOLVER`. Keep host-specific DNS credentials and certificate storage outside this repository.

## Automated deployment

Repository: https://github.com/nfinneyy/portfolio

Pushes to `main` and manual runs of **Deploy portfolio** use a dedicated runner named `weeboo-server-portfolio`, registered to this repository with the labels `self-hosted`, `linux`, `x64` and `portfolio`. The runner service starts automatically at boot.

The workflow checks out the selected commit, builds the image, recreates the portfolio service and waits for its health check:

```bash
docker compose --project-name portfolio up -d --build --wait --wait-timeout 90
```

It then checks local HTTP routing. A successful local routing check does not verify public DNS or HTTPS; check the public site after deployment as well.

The runner account needs Docker access and the host must already have the `homelab` network and Traefik configured. GitHub Actions supplies checkout credentials; no personal GitHub token is stored in the workflow.

## Runner management

On the host, from the dedicated runner installation directory:

```bash
sudo ./svc.sh status
sudo ./svc.sh stop
sudo ./svc.sh start
```

Stopping the runner leaves the deployed website container running. To migrate repositories, stop and uninstall the old service, remove its registration, register against the new repository with the `portfolio` label, then reinstall and start the service.

This runner was migrated from the previous repository to `nfinneyy/portfolio`. Other runner installations on the host are independent.

## Failures and rollback

Failed builds leave the existing container running. A failed health check requires inspecting the new container; automatic rollback is not configured.

```bash
docker compose --project-name portfolio ps
docker compose --project-name portfolio logs --tail 100 portfolio
```

To deploy an earlier version, revert the relevant commit on `main` and push. Avoid resetting the runner checkout manually during a deployment.
