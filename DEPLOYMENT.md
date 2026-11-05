# Portfolio deployment

Production domain: https://noahfinney.com (also serves www.noahfinney.com).

The mini PC runs the portfolio on the external Docker network `homelab`, behind Traefik. The `namecheaptls` resolver uses TLS-ALPN-01 on port 443 and stores certificates in `/home/weeboo/compositions/traefik/letsencrypt/namecheap-tls.json`. The existing Cloudflare resolver remains available to other sites.

Namecheap BasicDNS records: ALIAS `@` to `weeboo.xyz`, CNAME `www` to `noahfinney.com`. Remove conflicting parking/redirect records. The existing Cloudflare DDNS updater keeps weeboo.xyz current, and the ALIAS follows it. Keep weeboo.xyz DNS-only in Cloudflare. Port 443 must forward to Traefik. Port 80 currently answers from a separate nginx service; forwarding it to Traefik would enable the configured HTTP-to-HTTPS redirect.

Pushes to `main` and manual workflow runs deploy using the dedicated `portfolio` self-hosted runner at `/home/weeboo/actions-runner-portfolio`. The workflow builds the Docker image, recreates the portfolio service, and waits for its health check. Failed builds leave the existing container running. A failed health check requires inspecting the new container; automatic rollback is not configured.

The initial manual source copy is at `/home/weeboo/compositions/portfolio`; automated deployments use the runner checkout. To redeploy a previous version, revert the relevant commit on main and push.

Runner service management: `cd ~/actions-runner-portfolio` then `sudo ./svc.sh status`, `sudo ./svc.sh stop`, or `sudo ./svc.sh start`.
