export const SITE_URL = 'https://inventflow.com.ng'
export const SUPPORT_EMAIL = 'support@inventflow.com.ng'

export const MAIN_APP_URL =
  (import.meta.env.VITE_APP_URL as string | undefined)?.replace(/\/$/, '') ||
  'https://app.inventflow.com.ng'

export const WHATSAPP_URL =
  (import.meta.env.VITE_WHATSAPP_URL as string | undefined) ||
  'https://wa.me/2340000000000?text=Hello%20InventFlow%2C%20I%20would%20like%20to%20learn%20more.'

export const START_TRIAL_URL = `${MAIN_APP_URL}/welcome`
export const SIGN_IN_URL = `${MAIN_APP_URL}/login`
