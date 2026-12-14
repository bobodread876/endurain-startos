import { store } from './fileModels/store'
import { i18n } from './i18n'
import { sdk } from './sdk'
import { database, dbMountpoint, pgdataPath } from './utils'

export const { createBackup, restoreInit } = sdk.setupBackups(async () =>
  sdk.Backups.withPgDump({
    imageId: 'postgres',
    dbVolume: 'database',
    mountpoint: dbMountpoint,
    pgdataPath,
    database,
    user: database,
    password: async () => {
      const password = (await store.read().once())?.dbPassword
      if (!password) throw new Error(i18n('The database password is missing'))
      return password
    },
  })
    .addVolume('settings')
    .addVolume('uploads'),
)
