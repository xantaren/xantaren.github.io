import { defineConfig } from 'astro/config'

export default defineConfig({
  site: 'https://jaysonliang.com',
  output: 'static',
  build: {
    format: 'preserve',
  },
  trailingSlash: 'ignore',
})
