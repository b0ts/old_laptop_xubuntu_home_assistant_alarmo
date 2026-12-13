# Exploration log

Working notes for experiments, dead ends, and questions. This is not the reader-facing installation procedure. Record dates, observations, decisions and links; do not record secrets. Once verified, distill the useful path and checks into the relevant component document.

| Date | Question / experiment | Observation / evidence | Decision / next step |
|---|---|---|---|
| 2026-11-20 | Clean Docker state before documented installation | Remote check found `docker.io`, `docker-compose-v2`, `containerd` and `runc` not installed. Stale `docker.socket` still appeared active; `/var/lib/docker` and `/var/lib/containerd` and `docker` group membership remained. | Clear and verify remaining state with administrator access before the clean install. |
