import { cpSync, mkdirSync, readFileSync, writeFileSync, statSync, createReadStream } from 'node:fs'
import { join, extname, resolve, sep } from 'node:path'
import { createServer } from 'node:http'
import { render, routes } from './src/pages.js'

const layout = readFileSync('index.html', 'utf8')
cpSync('public', 'dist', { recursive: true })
for (const path of [...routes, '/404.html']) {
  const { title, description, html } = render(path)
  let page = layout
    .replace('<title>Social My Events</title>', () => `<title>${title}</title>`)
    .replace('<div id="app"></div>', () => html)
  if (description)
    page = page.replace(
      /name="description"\s+content="[^"]*"/,
      () => `name="description" content="${description}"`,
    )
  const file = path.endsWith('/') ? path + 'index.html' : path
  mkdirSync(join('dist', file, '..'), { recursive: true })
  writeFileSync(join('dist', file), page)
}
console.log(`Built ${routes.length} pages in dist/`)

if (process.argv.includes('--serve')) {
  const portArg = process.argv.indexOf('--port')
  const port = Number(portArg >= 0 ? process.argv[portArg + 1] : process.env.PORT || 5188)
  const types = {
    '.html': 'text/html; charset=utf-8',
    '.css': 'text/css',
    '.js': 'text/javascript',
    '.jpg': 'image/jpeg',
    '.webp': 'image/webp',
    '.woff2': 'font/woff2',
    '.mp4': 'video/mp4',
    '.webm': 'video/webm',
    '.vtt': 'text/vtt',
  }
  createServer((request, response) => {
    let file
    try {
      file = resolve('dist', '.' + decodeURIComponent(new URL(request.url, 'http://localhost').pathname))
      if (file !== resolve('dist') && !file.startsWith(resolve('dist') + sep)) throw Error()
      if (statSync(file).isDirectory()) file = join(file, 'index.html')
      if (!statSync(file).isFile()) throw Error()
    } catch {
      response.statusCode = 404
      file = 'dist/404.html'
    }
    response.setHeader('Content-Type', types[extname(file)] || 'application/octet-stream')
    const size = statSync(file).size
    // Browsers request byte ranges when starting or seeking videos.
    response.setHeader('Accept-Ranges', 'bytes')
    const range = request.headers.range?.match(/^bytes=(\d+)-(\d*)$/)
    const start = range ? Number(range[1]) : 0
    const end = range?.[2] ? Math.min(Number(range[2]), size - 1) : size - 1
    if (range) {
      if (start > end) {
        response.writeHead(416, { 'Content-Range': 'bytes */' + size }).end()
        return
      }
      response.statusCode = 206
      response.setHeader('Content-Range', `bytes ${start}-${end}/${size}`)
    }
    response.setHeader('Content-Length', end - start + 1)
    if (request.method === 'HEAD' || !size) return response.end()
    createReadStream(file, { start, end })
      .on('error', () => response.destroy())
      .pipe(response)
  }).listen(port, '127.0.0.1', () => console.log('http://127.0.0.1:' + port))
}
