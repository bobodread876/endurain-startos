import { randomBytes } from 'node:crypto'
import { store } from '../fileModels/store'
import { sdk } from '../sdk'
import { i18n } from '../i18n'

export const credentials = sdk.setupOnInit(async (effects) => {
  const s = await store.read().once()
  if (s?.dbPassword && s.secretKey && s.fernetKey) return
  if (s?.dbPassword || s?.secretKey || s?.fernetKey)
    throw new Error(i18n('Restore the original settings from backup.'))
  await store.merge(effects, {
    dbPassword: randomBytes(32).toString('hex'),
    secretKey: randomBytes(32).toString('hex'),
    fernetKey: randomBytes(32)
      .toString('base64')
      .replaceAll('+', '-')
      .replaceAll('/', '_'),
    allowMaps: false,
  })
})
