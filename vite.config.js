import { copyFileSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vitest/config'

const REPO_NAME = 'elbrus-rest'

function githubPagesSpa() {
  return {
    name: 'github-pages-spa',
    apply: 'build',
    closeBundle() {
      const distDir = fileURLToPath(new URL('./dist', import.meta.url))
      copyFileSync(resolve(distDir, 'index.html'), resolve(distDir, '404.html'))
      writeFileSync(resolve(distDir, '.nojekyll'), '')
    },
  }
}

export default defineConfig(({ command, isPreview }) => ({
  base: command === 'build' || isPreview ? `/${REPO_NAME}/` : '/',
  plugins: [react(), githubPagesSpa()],
  test: {
    environment: 'jsdom',
    setupFiles: './src/test/setup.js',
    css: true,
  },
}))
