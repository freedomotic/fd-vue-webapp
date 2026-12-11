// Freedomotic API endpoint configuration.
//
// Set VUE_APP_FD_API_URL in a Vue CLI env file (.env, .env.<mode> or
// .env.<mode>.local -- see .env.example) or in the shell environment
// before building/serving the app. For example, the Heroku demo runs
// with NODE_ENV=test, which loads .env.test:
//
//   NODE_ENV=test npm run start
//
// When VUE_APP_FD_API_URL is not set, fall back to a Freedomotic
// instance running on the same host that serves this webapp. This
// keeps local development working over localhost and LAN alike,
// without hardcoding any deployment-specific host in the source.
const configuredUrl = process.env.VUE_APP_FD_API_URL

const hostname = typeof window !== 'undefined'
  ? window.location.hostname
  : 'localhost'

export const FD_API_URL = (configuredUrl && configuredUrl.replace(/\/+$/, '')) ||
  'http://' + hostname + ':9111/v3'

// FD_API_URL includes the /v3 suffix, e.g. http://localhost:9111/v3
export const FD_EVENT_WS_URL = FD_API_URL.replace(/^http/, 'ws') + '/ws/event/'
