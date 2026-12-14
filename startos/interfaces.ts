import { primaryUrl } from './actions/primaryUrl'
import { i18n } from './i18n'
import { sdk } from './sdk'
import { hostId, interfaceId, uiPort } from './utils'

export const setInterfaces = sdk.setupInterfaces(async ({ effects }) => {
  const host = sdk.MultiHost.of(effects, hostId)
  const origin = await host.bindPort(uiPort, {
    protocol: 'http',
    proxy: { addXForwardedHeaders: true },
  })
  return [
    await origin.export([
      sdk.createInterface(effects, {
        id: interfaceId,
        name: 'Endurain',
        description: i18n('Open your activity archive'),
        type: 'ui',
        masked: false,
        schemeOverride: { ssl: 'https', noSsl: 'http' },
        username: null,
        path: '',
        query: {},
        preferredLauncherAddress: await primaryUrl.bestUsable(effects).const(),
      }),
    ]),
  ]
})
