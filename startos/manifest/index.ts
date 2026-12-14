import { setupManifest } from '@start9labs/start-sdk'
import { long, short } from './i18n'
export const manifest = setupManifest({
  id: 'endurain',
  title: 'Endurain',
  license: 'AGPL-3.0',
  packageRepo: 'https://github.com/bobodread876/endurain-startos',
  upstreamRepo: 'https://github.com/endurain-project/endurain',
  marketingUrl: 'https://endurain.com',
  donationUrl: null,
  description: { short, long },
  volumes: ['database', 'uploads', 'settings', 'onboarding'],
  images: {
    endurain: {
      source: {
        dockerTag:
          'ghcr.io/endurain-project/endurain:v0.21.2@sha256:dc74884c2875ea6a8c4273e6f9e85b972e36f5ab286ae37bd3884e3fb6e1c60a',
      },
      arch: ['x86_64', 'aarch64'],
    },
    postgres: {
      source: {
        dockerTag:
          'docker.io/postgres:18@sha256:74935e72241653ca55e0414067e6d8763aceb8a810eb51b452253ec3dcfc4336',
      },
      arch: ['x86_64', 'aarch64'],
    },
  },
})
