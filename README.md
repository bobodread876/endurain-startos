<p align="center"><img src="icon.svg" alt="Endurain" width="124"></p>

# Endurain on StartOS

An independent, non-commercial integration of [Endurain](https://github.com/endurain-project/endurain). Endurain® is a registered trademark of João Vitória Silva. This package is not the official Endurain project. See [trademark terms](TRADEMARK.md), [instructions](instructions.md) and [maintenance](UPDATING.md).

## Table of Contents

[Runtime](#image-and-container-runtime) · [Volumes](#volume-and-data-layout) · [Models](#file-models) · [Dependencies](#dependencies) · [Network](#network-access-and-interfaces) · [Setup](#installation-and-first-run-flow) · [Actions](#actions) · [Tasks](#tasks) · [Checks](#health-checks) · [Backup](#backups-and-restore) · [Limits](#limitations-and-differences) · [Reference](#quick-reference-for-ai-consumers)

## Image and Container Runtime

The manifest pins upstream multi-architecture images for the application and PostgreSQL 18. A root oneshot prepares only the mount roots. The app runs as its upstream non-root user. The startup adapter in [assets](assets) diverts the single-use onboarding token from logs and defaults to route lines over local background tiles with geocoding disabled. It changes only the disposable application layer and fails on unmatched source anchors.

## Volume and Data Layout

| Volume | Location | Purpose |
|---|---|---|
| uploads | /app/backend/data | Original activities, images, attachments and generated files |
| database | /var/lib/postgresql | PostgreSQL 18 data in 18/docker |
| settings | SDK only | Credentials, encryption keys, preferred address, location preference |
| onboarding | /setup | First-use token, replaced or removed at startup |

## File Models

settings/store.json contains the DB password, signing and Fernet keys, primaryUrl and allowMaps. Partial key sets are rejected. The initial secret set is generated with cryptographic randomness. onboarding/setup.json is accessible from the masked action and excluded from backups.

## Dependencies

No other package or fitness service is required. The packaged database only listens on loopback.

## Network Access and Interfaces

StartOS exposes the application on port 8080 via the web host, with HTTPS handled by StartOS. Use its selected primary URL. The app may check GitHub for updates. External map areas and reverse geocoding are opt-in. Enabling maps or configuring providers and integrations may send data outside the server.

## Installation and First-Run Flow

On first start, launch the preferred address and paste the setup code into the first-account form. Only the first account creation is allowed through this path. Use the application for subsequent user management.

## Actions

- **Setup code** shows the initial token while onboarding. Tokens expire after 24 hours and are useless after the first account is created.
- **Set primary URL** selects the single origin used by the app.
- **Online maps** changes external map and place-name settings while stopped.

## Tasks

None. The default URL is selected from available StartOS addresses.

## Health Checks

The PostgreSQL readiness check waits for the private listener. The web check queries the public onboarding status endpoint. Sign-in and import require a separate functional test.

## Backups and Restore

The SDK stops writers and performs a PostgreSQL dump. Settings and uploads travel with the dump. Restore all three together. Avoid changing the PostgreSQL major version without a migration test. The original encryption keys must survive for the original data to remain usable.

## Limitations and Differences

The owner can opt into external maps after installation. Without that opt-in, the app displays local route geometry and omits external place names. Browsers reaching a different hostname from the primary URL can fail configuration. Raw credentials, backup contents and GPS data are private.

## Quick Reference for AI Consumers

- Package ID `endurain`, daemons `postgres` and `endurain`, public interface `web`.
- Actions `setup-code`, `set-primary-url` and `location-services`. Do not log their sensitive results.
- Build in a StartOS packaging workspace with `npm ci`, `make arm` and `make x86`.
- Source changes are contained in [prepare.py](assets/prepare.py) and [startos_tiles.py](assets/startos_tiles.py). Upstream is [pinned here](https://github.com/endurain-project/endurain/tree/v0.21.2).
