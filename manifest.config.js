import { defineManifest } from '@crxjs/vite-plugin'
import pkg from './package.json'

export default defineManifest({
  manifest_version: 3,
  name: "PassPoint", // official brand name
  version: pkg.version,
  icons: {
    48: 'public/logo.png',
  },
  // security measures to prevent XSS attacks
  permissions: [
    'activeTab',
    'scripting'
  ],
  action: {
    default_icon: {
      48: 'public/logo.png',
    },
    default_popup: 'src/popup/index.html', // popup page for UI and UX
  }
})
