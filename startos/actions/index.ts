import { sdk } from '../sdk'
import { i18n } from '../i18n'
import { setupCode, store } from '../fileModels/store'
import { primaryUrl } from './primaryUrl'

const code = sdk.Action.withoutInput(
  'setup-code',
  async () => ({
    name: i18n('Setup code'),
    description: i18n('Create the first administrator in Endurain.'),
    warning: null,
    allowedStatuses: 'only-running',
    group: null,
    visibility: 'enabled',
  }),
  async () => {
    const token = await setupCode.read((s) => s.token).once()
    if (!token)
      throw new Error(
        i18n(
          'No setup code. Wait for startup or sign in to your existing account.',
        ),
      )
    return {
      version: '1' as const,
      title: i18n('Setup code'),
      message: i18n(
        'Valid only before the first account is created. Restart for a new code.',
      ),
      result: {
        type: 'single' as const,
        name: i18n('Setup code'),
        description: null,
        value: token,
        masked: true,
        copyable: true,
        qr: false,
        launchable: false,
      },
    }
  },
)
const maps = sdk.Action.withInput(
  'location-services',
  async () => ({
    name: i18n('Online maps'),
    description: i18n(
      'Choose whether to request maps and place names from external providers.',
    ),
    warning: null,
    allowedStatuses: 'only-stopped',
    group: null,
    visibility: 'enabled',
  }),
  sdk.InputSpec.of({
    allowMaps: sdk.Value.toggle({
      name: i18n('Allow external maps and place names'),
      description: i18n(
        'Providers may receive the start of your route, map areas and your IP address.',
      ),
      warning: null,
      default: false,
    }),
  }),
  async () => ({
    allowMaps: (await store.read((s) => s.allowMaps).once()) ?? false,
  }),
  async ({ effects, input }) => {
    await store.merge(effects, { allowMaps: input.allowMaps })
  },
)
export const actions = sdk.Actions.of()
  .addAction(code)
  .addAction(primaryUrl.action)
  .addAction(maps)
