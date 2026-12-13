# OpenCloud Word Viewer

An OpenCloud web app that renders **.docx** files directly in the browser
(docx-preview renderer). It is a read-only viewer: the app never writes back
into the file.

## Enable on your OpenCloud instance

1. Build the app:

   ```sh
   pnpm install
   pnpm build
   ```

   The built app is in `dist/` (it contains `manifest.json`, `js/` and `assets/`).

2. Copy the app folder into the web application directory of your server:

   - opencloud-compose setup: `opencloud-compose/config/opencloud/apps/` (any folder name, e.g. `office-viewer`)
   - any other setup: `$OC_DATA_DIR/web/assets/apps/` (create the directory if it does not exist yet)

3. Restart OpenCloud:

   ```sh
   docker compose restart
   ```

4. After the restart the app is active automatically. Opening a `.docx` file
   in the OpenCloud Files view uses this viewer.

Official admin docs:
<https://docs.opencloud.eu/docs/next/admin/configuration/web-interface/web-applications>

## Development

- `pnpm build:w` - watch build
- `pnpm test:unit` - unit tests (vitest)
- `pnpm lint` - eslint
- `docker compose up` - runs an OpenCloud server with this app mounted from `./dist`
- `harness/` - test documents for manual layout checks

## License

Apache-2.0