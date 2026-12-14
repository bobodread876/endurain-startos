# Updating Endurain

Check the stable release and its security notes at https://github.com/endurain-project/endurain/releases. Keep the v prefix on the image tag. Pin the ARM64 and x86_64 index digest in startos/manifest/index.ts. Check the recommended PostgreSQL image in the upstream Compose example. A new PostgreSQL major version needs a separate migration and restore test.

Compare the upstream entrypoint, public settings schema, onboarding job, geocoding settings and route renderer with assets/prepare.py. Each source replacement must match exactly once. Review AGPL obligations and TRADEMARK.md. Use StartOS version nodes to preserve upgrade history.

Run npm ci, make format, npx tsc --noEmit and make. Validate both architectures. Test setup and login through the preferred StartOS URL, a private GPX import with media, a second account with no access, private maps, optional online maps and a full StartOS restore. Do not log setup tokens, cookies, workout files or location details.
