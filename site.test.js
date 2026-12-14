import { test } from 'node:test'
import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import { routes, reviewContent } from './src/pages.js'
import { services } from './src/services.js'
import { reviews } from './src/reviews.js'

for (const path of routes) {
  test(path, () => {
    const page = readFileSync('dist' + path + 'index.html', 'utf8')
    assert.equal(page.match(/<h1\b/g)?.length, 1)
    for (const [,url] of page.matchAll(/(?:src|href|poster)="(\/[^"]*)"/g)) {
      const [pathname, fragment] = url.split('#')
      assert.ok(existsSync('dist' + pathname), url)
      if (fragment) {
        assert.ok(readFileSync('dist' + pathname + 'index.html', 'utf8').includes(`id="${fragment}"`), url)
      }
    }
    const buttons = [...page.matchAll(/href="https:\/\/wa.me\/(\d+)\?text=([^"]+)"/g)]
    assert.ok(buttons.length)
    const service = services.find(s => path.endsWith('/'+s.slug+'/'))
    for(const [,phone,text] of buttons){
      assert.equal(phone,'919664166262')
      if(service) assert.ok(decodeURIComponent(text).includes(service.name))
    }
    if(service) assert.ok(page.includes('content="' + service.intro + '"'))
  })
}
test('video review with captions', () => {
  reviews.push({...reviews[0],video:'/videos/example.mp4',captions:'/videos/example.vtt'})
  try {
    const markup = reviewContent(reviews.length - 1)
    assert.match(markup, /<video controls playsinline/)
    assert.ok(markup.includes('/videos/example.mp4'))
    assert.ok(markup.includes('/videos/example.vtt'))
  } finally {
    reviews.pop()
  }
})
