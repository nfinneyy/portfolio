# Portfolio deployment

Production domain: https://noahfinney.com (also serves www.noahfinney.com).

The mini PC runs the portfolio on the external Docker network `homelab`, behind Traefik. The `namecheaphttp` resolver uses HTTP-01 on port 80 and stores certificates in `/home/weeboo/compositions/traefik/letsencrypt/namecheap-http.json`. The existing Cloudflare resolver remains available to other sites.

Namecheap BasicDNS records: A `@` to `84.64.239.181`, CNAME `www` to `noahfinney.com`. Remove conflicting parking/redirect records. If the home public IP changes, update the A record. Port 80 and 443 must continue forwarding to the mini PC.

Pushes to `main` and manual workflow runs deploy using the dedicated `portfolio` self-hosted runner at `/home/weeboo/actions-runner-portfolio`. The workflow builds the Docker image, recreates the portfolio service, and waits for its health check. Failed builds leave the existing container running. A failed health check requires inspecting the new container; automatic rollback is not configured.

The initial manual source copy is at `/home/weeboo/compositions/portfolio`; automated deployments use the runner checkout. To redeploy a previous version, revert the relevant commit on main and push.

Runner service management: `cd ~/actions-runner-portfolio` then `sudo ./svc.sh status`, `sudo ./svc.sh stop`, or `sudo ./svc.sh start`.
