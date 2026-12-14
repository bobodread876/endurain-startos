import { FileHelper, z } from '@start9labs/start-sdk'
import { sdk } from '../sdk'

export const store = FileHelper.json(
  { base: sdk.volumes.settings, subpath: 'store.json' },
  z.object({
    dbPassword: z.string().min(32).optional(),
    secretKey: z.string().min(32).optional(),
    fernetKey: z.string().length(44).optional(),
    primaryUrl: z.string().optional(),
    allowMaps: z.boolean().optional(),
  }),
)
export const setupCode = FileHelper.json(
  { base: sdk.volumes.onboarding, subpath: 'setup.json' },
  z.object({ token: z.string().optional() }),
)
