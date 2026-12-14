import { store } from '../fileModels/store'
import { i18n } from '../i18n'
import { sdk } from '../sdk'
import { hostId, interfaceId } from '../utils'

export const primaryUrl = sdk.setupPrimaryUrl({
  id: 'set-primary-url',
  hostId,
  interfaceId,
  ssl: true,
  metadata: {
    name: i18n('Set primary URL'),
    description: i18n('Choose the address you will use to open Endurain.'),
    warning: null,
    allowedStatuses: 'any',
    group: null,
    visibility: 'enabled',
  },
  field: { name: i18n('Address'), description: null },
  get: store.read((state) => state.primaryUrl),
  set: (effects, url) => store.merge(effects, { primaryUrl: url }),
})
