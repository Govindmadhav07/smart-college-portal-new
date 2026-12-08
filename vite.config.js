import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

const isGitHubActions = process.env.GITHUB_ACTIONS === 'true'

export default defineConfig({
  plugins: [react()],
  // GitHub Pages serves project sites from /<repository-name>/.
  // Other hosts such as Vercel continue to use the root path.
  base: isGitHubActions ? '/smart-college-portal-new/' : '/',
})
