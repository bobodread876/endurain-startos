export const DEFAULT_LANG = 'en_US'
const dict = {
  'Restore the original settings from backup.': 0,
  'Open your activity archive': 1,
  'Set primary URL': 2,
  'Choose the address you will use to open Endurain.': 3,
  Address: 4,
  'Setup code': 5,
  'Create the first administrator in Endurain.': 6,
  'No setup code. Wait for startup or sign in to your existing account.': 7,
  'Valid only before the first account is created. Restart for a new code.': 8,
  'Online maps': 9,
  'Choose whether to request maps and place names from external providers.': 10,
  'Allow external maps and place names': 11,
  'Providers may receive the start of your route, map areas and your IP address.': 12,
  'The database password is missing': 13,
  'Database ready': 14,
  'Waiting for the database': 15,
  'Endurain is ready': 16,
  'Waiting for Endurain': 17,
} as const
export type I18nKey = keyof typeof dict
export type LangDict = Record<(typeof dict)[I18nKey], string>
export default dict
