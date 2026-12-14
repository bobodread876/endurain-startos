import { primaryUrl } from './actions/primaryUrl'
import { store } from './fileModels/store'
import { i18n } from './i18n'
import { sdk } from './sdk'
import {
  uiPort,
  database,
  databasePort,
  dbMountpoint,
  pgdataPath,
} from './utils'

export const main = sdk.setupMain(async ({ effects }) => {
  const settings = await store.read().const(effects)
  if (!settings?.dbPassword || !settings.fernetKey || !settings.secretKey)
    throw new Error(i18n('Restore the original settings from backup.'))
  const url = await primaryUrl.bestUsable(effects).const()
  if (!url)
    throw new Error(i18n('Choose the address you will use to open Endurain.'))
  const db = sdk.SubContainer.of(
    effects,
    { imageId: 'postgres' },
    sdk.Mounts.of().mountVolume({
      volume: sdk.volumes.database,
      subpath: null,
      mountpoint: dbMountpoint,
      readonly: false,
    }),
    'postgres',
  )
  const mounts = sdk.Mounts.of()
    .mountVolume({
      volume: sdk.volumes.uploads,
      subpath: null,
      mountpoint: '/app/backend/data',
      readonly: false,
    })
    .mountVolume({
      volume: sdk.volumes.onboarding,
      subpath: null,
      mountpoint: '/setup',
      readonly: false,
    })
    .mountAssets({ subpath: null, mountpoint: '/startos-assets' })
  const app = sdk.SubContainer.of(
    effects,
    { imageId: 'endurain' },
    mounts,
    'web',
  )
  return sdk.Daemons.of(effects)
    .addOneshot('permissions', {
      subcontainer: sdk.SubContainer.of(
        effects,
        { imageId: 'endurain' },
        mounts,
        'permissions',
      ),
      exec: {
        command: ['chown', '1000:1000', '/app/backend/data', '/setup'],
        user: 'root',
      },
      requires: [],
    })
    .addDaemon('postgres', {
      subcontainer: db,
      exec: {
        command: sdk.useEntrypoint([
          'postgres',
          '-c',
          'listen_addresses=127.0.0.1',
        ]),
        runAsInit: true,
        env: {
          PGDATA: dbMountpoint + pgdataPath,
          POSTGRES_USER: database,
          POSTGRES_DB: database,
          POSTGRES_PASSWORD: settings.dbPassword,
          POSTGRES_INITDB_ARGS: '--auth-host=scram-sha-256',
        },
      },
      ready: {
        display: 'PostgreSQL',
        gracePeriod: 120000,
        fn: () =>
          sdk.healthCheck.checkPortListening(effects, databasePort, {
            successMessage: i18n('Database ready'),
            errorMessage: i18n('Waiting for the database'),
          }),
      },
      requires: [],
    })
    .addDaemon('endurain', {
      subcontainer: app,
      exec: {
        command: [
          '/bin/sh',
          '-ec',
          'python3 /startos-assets/prepare.py && exec /docker-entrypoint.d/start.sh',
        ],
        runAsInit: true,
        env: {
          ENDURAIN_HOST: url.replace(/\/$/, ''),
          SECRET_KEY: settings.secretKey,
          FERNET_KEY: settings.fernetKey,
          DB_USER: database,
          DB_DATABASE: database,
          DB_HOST: '127.0.0.1',
          DB_PORT: String(databasePort),
          DB_PASSWORD: settings.dbPassword,
          STARTOS_ONLINE_MAPS: settings.allowMaps ? 'true' : 'false',
          PYTHONPATH: '/startos-assets:/app/backend',
          WEB_WORKERS: '1',
          BEHIND_PROXY: 'false',
        },
      },
      ready: {
        display: 'Endurain',
        gracePeriod: 180000,
        fn: () =>
          sdk.healthCheck.checkWebUrl(
            effects,
            `http://127.0.0.1:${uiPort}/api/v1/public/onboarding`,
            {
              successMessage: i18n('Endurain is ready'),
              errorMessage: i18n('Waiting for Endurain'),
            },
          ),
      },
      requires: ['permissions', 'postgres'],
    })
})
