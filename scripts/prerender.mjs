// Pre-renders the React app into dist/index.html so crawlers (and first paint) get real HTML.
import { readFileSync, writeFileSync, rmSync } from 'node:fs'
import { resolve, dirname } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const serverEntry = resolve(root, 'dist-server/entry-server.js')
const { render } = await import(pathToFileURL(serverEntry).href)

const htmlPath = resolve(root, 'dist/index.html')
const template = readFileSync(htmlPath, 'utf8')
if (!template.includes('<!--app-html-->')) throw new Error('Placeholder <!--app-html--> not found in dist/index.html')
writeFileSync(htmlPath, template.replace('<!--app-html-->', render()))
rmSync(resolve(root, 'dist-server'), { recursive: true, force: true })
console.log('✓ pre-rendered dist/index.html')
