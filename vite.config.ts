import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { announcementTexts } from './announcementTexts.ts'
import { photoFiles } from './photoFiles.ts'
import { staticPages } from './staticPages.ts'

// https://vite.dev/config/
export default defineConfig({
  // Set by deploy.yml: the folder in which GitHub Pages serves the site, empty with a domain of its own.
  base: `${process.env.BASE_PATH ?? ''}/`,
  plugins: [react(), announcementTexts(), photoFiles(), staticPages()],
})
