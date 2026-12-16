import { existsSync } from 'node:fs'
import { services } from './services.js'
import { projects } from './projects.js'
import { reviews, reviewReels, reviewHighlight } from './reviews.js'
import feed from './feed.json' with { type: 'json' }
import { icon, heart } from './icons.js'

const external = 'target="_blank" rel="noopener noreferrer"'
const instagram = 'https://www.instagram.com/socialmyevents/'
const servicePath = (service) => '/services/' + service.slug + '/'
const labels = {
  home: 'Home',
  services: 'Services',
  feed: 'Feed',
  reviews: 'Reviews',
  about: 'About Us',
  contact: 'Contact',
}
const path = (key) => (key === 'home' ? '/' : '/' + key + '/')
export const routes = [...Object.keys(labels).map(path), ...services.map(servicePath)]
export const whatsapp = (message) => 'https://wa.me/919664166262?text=' + encodeURIComponent(message)
const book = (service, label = 'Book on WhatsApp') =>
  `<a class="button book" ${external} href="${whatsapp("Hi Social My Events! I'd love to check availability and pricing for " + (service || 'my event') + '.')}">${icon('whatsapp')}<span>${label}</span></a>`
const brand = `<a class="brand" href="/" aria-label="Social My Events home"><svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="20.7" stroke="currentColor" stroke-width="5.5" fill="none"/><path fill="currentColor" d="M23 11a13 13 0 1 1-11 8A7 7 0 1 0 23 11"/></svg><span>Social <i>My</i> Events</span></a>`
const escape = (text) => text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('"', '&quot;')
const photo = (name, alt, eager = false) =>
  `<img src="/images/${name}.webp" alt="${escape(alt)}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'}>`
const servicePhoto = (service, eager) =>
  photo(service.cardImage || service.image, service.cardAlt || service.alt, eager)
const go = (href, text, symbol = 'upRight') =>
  `<a href="${href}" class="inline-link">${text}${icon(symbol)}</a>`
const kicker = (text) => `<span class="kicker">${text}</span>`
function navigation(active, mobile = false) {
  return `<nav class="${mobile ? 'dock' : 'links'}" aria-label="${mobile ? 'Mobile' : 'Main'}">${Object.entries(
    labels,
  )
    .map(([key, label]) => {
      const link = `<a href="${path(key)}" ${active === key ? 'aria-current="page"' : ''}>${mobile ? icon(key) : ''}${label}</a>`
      if (key !== 'services' || mobile) return link
      return `<div class="dropdown">${link}<button aria-expanded="false" aria-controls="menu" aria-label="Service menu">${icon('chevron')}</button>
      <div id="menu" hidden>${services.map((s) => go(servicePath(s), s.name)).join('')}</div></div>`
    })
    .join('')}</nav>`
}
const heroPhotos = [
  ['bride', 'Bride in an embroidered lehenga'],
  ['together', 'Preet and Varun walking together at their wedding'],
  ['palace', 'Preet and Varun together outdoors'],
  ['party', 'Wedding guests dancing beneath the reception canopy'],
]
function hero() {
  const strip = services.map((s) => `<span>${s.name}</span>${icon('burst')}`).join('')
  return `<section class="hero">
    <div class="prints">
      ${heroPhotos.map(([name, alt]) => `<div class="print ${name}"><button title="Enlarge photograph" class="polaroid" data-zoom="${name}">${photo(name, alt, true)}</button></div>`).join('')}
      <svg class="rays" viewBox="0 0 64 60" aria-hidden="true"><path d="m5 32 3-26M20 40 42 9M31 51 58 41"/></svg>
      ${heart}
      <svg class="swirl" viewBox="0 0 146 92" aria-hidden="true"><path d="M141 9C126 74 33 74 57 38C76 14 98 91 7 74M22 61 5 74l18 13"/></svg>
    </div>
    <div class="hero-copy">
      <div class="eyebrow">${icon('burst')} Wedding & Event Content Studio ${icon('burst')}</div>
      <h1>Your wedding,<br><i>unfiltered.<svg viewBox="0 0 440 29" aria-hidden="true"><path d="M4 24Q160 -5 424 9 Q291 9 186 22"/></svg></i></h1>
      <p>Content for weddings, parties and bridal looks.<br class="wide"> From the first invite to the same day edit.</p>
      <div class="actions"><a class="button" href="#services">Explore services ${icon('down')}</a><a class="button outline" href="/feed/">${icon('instagram')} View our feed</a></div>
    </div>
    <a href="#services" class="scroll">${icon('down')} Scroll to explore</a>
  </section>
  <div class="marquee" aria-hidden="true"><div>${strip}</div><div>${strip}</div></div>`
}
function catalogue(full = false) {
  const tag = full ? 'h1' : 'h2'
  return `<section class="section wrap catalogue ${full ? 'full' : ''}" id="services">
    <div class="section-heading">${kicker('Our services')}<${tag}>From the invite <i>to the last dance.</i></${tag}></div>
    <div class="cards">${services
      .map(
        (s, i) => `<a class="service" href="${servicePath(s)}" data-reveal>
      <div>${servicePhoto(s, full && i < 3)}</div>
      <h3>${s.name}${icon('upRight')}</h3><p>${s.intro}</p></a>`,
      )
      .join('')}</div>
    <div class="actions">${full ? book() : go('/services/', 'All services', 'next')}</div>
  </section>`
}
const projectCardText = (name, label) => `<h3>${escape(name)} ${icon('upRight')}</h3><p>${escape(label)}</p>`

export function reviewContent(index) {
  const r = reviews[index]
  const poster = r.poster || (r.image ? '/images/' + r.image + '.webp' : '')
  const image = !r.video && poster
    ? `<div class="portfolio-photo couple-photo"><img loading="lazy" src="${poster}" alt=""></div>`
    : ''
  const detail = [
    r.rating ? `<span class="rating" aria-label="${r.rating} stars">${'★'.repeat(r.rating)}</span>` : '',
    r.quote ? `<blockquote>“${escape(r.quote)}”</blockquote>` : '',
    r.profile ? `<a class="inline-link" href="${r.profile}" ${external}>See their wedding ${icon('upRight')}</a>` : '',
  ].join('')
  return `<article class="couple-review">
    ${r.video
      ? `<video controls playsinline preload="metadata" ${poster ? `poster="${poster}"` : ''} src="${r.video}">${r.captions ? `<track default src="${r.captions}" kind="captions" srclang="en">` : ''}</video>`
      : ''}
    ${r.href
      ? `<a class="portfolio-card couple-link" href="${escape(r.href)}" ${external}>${image}<div class="couple-summary">${projectCardText(r.couple, r.label)}</div></a>${detail ? `<div class="couple-summary">${detail}</div>` : ''}`
      : `${image}<div class="couple-summary"><h3>${escape(r.couple)}</h3>${detail}</div>`}
  </article>`
}
function localReel(id, className, label, content, review) {
  const video = `/videos/reels/${id}`
  const mp4 = existsSync(new URL(`../public${video}.mp4`, import.meta.url)) ? ` data-video="${video}.mp4"` : ''
  const webm = existsSync(new URL(`../public${video}.webm`, import.meta.url)) ? ` data-webm="${video}.webm"` : ''
  const reviewMarker = review ? ' data-review-reel' : ''
  const details = review?.instagramUrl
    ? ` data-instagram-url="${escape(review.instagramUrl)}" data-audio-credit="${escape(review.audio || '')}"`
    : ''
  return `<button class="${className}" type="button" data-local-reel="${id}"${mp4}${webm}${reviewMarker}${details} aria-haspopup="dialog" aria-label="${escape(label)}">${content}</button>`
}

function reviewReel(reel) {
  const label = `Watch ${reel.title}`
  const content = `<img loading="lazy" src="${reel.image}" alt=""><span>${icon('reel')} ${reel.title}</span>`
  return localReel(reel.id, 'review-reel', label, content, reel)
}

function testimonials(full = false) {
  const tag = full ? 'h1' : 'h2'
  return `<section class="testimonials section" id="reviews">
    <div class="wrap">
      <div class="section-heading"><${tag}>Client <i>reviews.</i> ${heart}</${tag}></div>
      <div class="review-reels">${reviewReels.map(reviewReel).join('')}</div>
      <div class="actions review-highlight">
        <a class="inline-link" href="${reviewHighlight}" ${external}>Happy Client highlights ${icon('upRight')}</a>
        ${full ? '' : go('/reviews/', 'View reviews', 'next')}
      </div>
      ${full ? `<h2 class="couples-heading" id="featured-couples">Featured couples</h2><div class="couple-reviews">${reviews.map((_,i) => reviewContent(i)).join('')}</div>` : ''}
    </div>
  </section>`
}
function feedPost(post) {
  const cover = `<img loading="lazy" src="${post.cover}" alt="">`
  const stats = `<span aria-hidden="true">${icon('about')}${post.likes} ${icon('contact')}${post.comments}</span>`
  if (post.video === false) {
    return `<a class="ig-post" ${external} href="https://www.instagram.com/p/${post.id}/" aria-label="${escape(post.caption)}">${cover}${stats}</a>`
  }
  return localReel(post.id, 'ig-post', post.caption, `${cover}${icon('reel')}${stats}`)
}

function gallery(full = false) {
  return `<section class="section wrap gallery ${full ? 'profile' : ''}">
    ${
      full
        ? `<div class="ig-head">
      <a class="avatar" href="${instagram}" ${external}><img src="/images/profile.jpg" alt="Social My Events Instagram"></a>
      <div class="account"><h1>${feed.username}</h1><a ${external} href="${instagram}">Follow</a><a ${external} href="https://ig.me/m/socialmyevents">Message</a></div>
      <div class="stats">${['posts', 'followers', 'following'].map((key) => `<span><b>${feed[key]}</b> ${key}</span>`).join('')}</div>
      <div class="bio"><strong>Social My Events</strong><br>Wedding &amp; event content · Photography · Same Day Edit<br>Digital invites, wedding websites &amp; save the dates<br><a href="${whatsapp('Hi Social My Events! Can we talk about my event?')}" ${external}>Book on WhatsApp ↗</a></div>
    </div><div class="ig-tabs"><span>${icon('feed')} Posts</span><a href="${instagram}reels/" ${external}>${icon('reel')} Reels</a></div>`
        : `<div class="section-heading">${kicker('On Instagram')}<h2>On the <i>feed.</i></h2>${go('/feed/', '@socialmyevents')}</div>`
    }
    <div class="ig-grid">${feed.media.map(feedPost).join('')}</div>
    <div class="actions">${full ? `<a class="button" ${external} href="${instagram}">${icon('instagram')} See more on Instagram</a>` : go('/feed/', 'View our feed', 'next')}</div>
  </section>`
}
function portfolio() {
  return `<section class="section wrap portfolio" id="work">
    <div class="section-heading"><h2>Selected <i>work.</i></h2></div>
    <div class="cards">${projects.map(project => `
      <a class="portfolio-card" href="${project.href}" ${external}
        aria-label="${project.action} for ${escape(project.name)}">
        <div class="portfolio-photo"><img loading="lazy" src="${project.image}" alt=""></div>
        ${projectCardText(project.name, project.label)}
      </a>`).join('')}</div>
  </section>`
}
function feature() {
  const s = services.at(-1)
  return `<section class="feature"><div>${photo(s.image, s.alt)}</div><div data-reveal>${kicker('Same Day Edit')}<h2>Married today.<br><i>On screen tonight.</i></h2>
    <p>${s.detail}</p>${go(servicePath(s), 'How it works')}${book(s.name)}</div></section>`
}
function detail(s) {
  const next = services[(services.indexOf(s) + 1) % services.length]
  return `<section class="wrap split section detail"><div class="portrait">${servicePhoto(s, true)}</div><div>
    ${go('/services/', 'All services', 'next')}
    <h1>${s.name.slice(0, s.name.lastIndexOf(' '))} <i>${s.name.split(' ').at(-1)}</i></h1>
    <p>${s.detail}</p>${book(s.name)}
  </div></section>
  <section class="section steps"><div class="wrap"><h2>How it <i>works.</i></h2><div>${s.steps.map(([title, desc], i) => `<article data-reveal><span>0${i + 1}</span><h3>${title}</h3><p>${desc}</p></article>`).join('')}</div>${go(servicePath(next), 'Next service · ' + next.name, 'next')}</div></section>
  ${testimonials()}`
}
function about() {
  return `<section class="wrap split section"><div class="portrait">${photo('palace', heroPhotos[2][1], true)}</div><div>
    ${kicker('About us')}<h1>We’re Social <i>My Events.</i></h1>
    <p>We create content for weddings, parties and all kinds of events. Makeup artists can book us to film their brides, from the last touch-up to the finished look.</p>
    <p>While you’re at the mandap, we’re watching your mum’s face. While you’re getting ready, we’re catching your friends rehearsing their surprise. Those little moments belong in your wedding story too.</p>
    ${go('/feed/#work', 'See our work')}</div></section>
    <section class="feature"><div>${photo('party', heroPhotos[3][1])}</div><div>${kicker('What we do')}<h2>Before, during <i>&amp; after.</i></h2>
    <p>Start with a save the date, digital invite or wedding website. On the day, our creators and photographers capture the celebrations. Our on-site editor can even have a film ready before the party ends.</p>
    ${go('/services/', 'Explore services')}</div></section>${testimonials()}`
}
function contact() {
  return `<section class="section wrap split contact"><div>
    ${kicker('Contact us')}<h1>Tell us <i>everything.</i></h1><p>Share what you know so far. We’ll go over dates, ideas and pricing with you on WhatsApp.</p>
    ${book(null, '+91 96641 66262')}<br><a class="inline-link" href="${instagram}" ${external}>${icon('instagram')} @socialmyevents</a></div>
    <form id="inquiry">
      <label>Your name<input name="couple" required autocomplete="name" placeholder="Your name or business name" maxlength="100" pattern=".*\\S.*"></label>
      <label>Event type <small>(optional)</small><select name="eventType">
        <option value="">Select event type</option><option>Wedding</option><option>Party</option>
        <option>Bridal coverage for a makeup artist</option><option>Other event</option>
      </select></label>
      <label>Event date <small>(optional)</small><input name="date" type="date"></label>
      <label>City or venue <small>(optional)</small><input name="city" maxlength="120" placeholder="Where is the event?"></label>
      <fieldset><legend>What are you interested in?</legend>${services.map((s) => `<label><input type="checkbox" name="service" value="${s.name}"><span>${s.name}</span></label>`).join('')}</fieldset>
      <label>Details <small>(optional)</small><textarea name="details" maxlength="600" rows="3" placeholder="Tell us about your plans…"></textarea></label>
      <button class="button">${icon('whatsapp')} Continue on WhatsApp</button><small>You can review your message before sending.</small>
    </form>
  </section>`
}
function footer(active, service) {
  return `<footer>${active !== 'contact' ? `<div class="wrap booking"><h2>Let’s talk <i>events.</i></h2><div class="actions">${book(service)} ${go('/contact/', 'Plan your enquiry')}</div></div>` : ''}
    <div class="wrap footlinks">${brand}<nav aria-label="Footer">${Object.entries(labels)
      .map(([k, l]) => `<a href="${path(k)}">${l}</a>`)
      .join('')}</nav>
    <a ${external} href="${instagram}">${icon('instagram')} @socialmyevents</a></div>
    <div class="wrap copyright">© ${new Date().getFullYear()} Social My Events <a href="tel:+919664166262">+91 96641 66262</a></div>
  </footer>`
}
export function render(url) {
  const current = url.replace(/\/$/, '') + '/'
  const s = services.find((item) => servicePath(item) === current)
  const active = s ? 'services' : Object.keys(labels).find((key) => path(key) === current)
  const pages = {
    home: () => hero() + catalogue() + portfolio() + testimonials() + feature() + gallery(),
    services: () => catalogue(true) + testimonials(),
    feed: () => gallery(true) + portfolio(),
    reviews: () => testimonials(true) + portfolio(),
    contact,
    about,
  }
  const title =
    active === 'home'
      ? 'Social My Events — Wedding & Event Content Studio'
      : (s?.name || labels[active] || 'Page not found') + ' | Social My Events'
  const body = s
    ? detail(s)
    : pages[active]?.() ||
      '<section class="section wrap"><h1>Page not found</h1><a class="button" href="/">Back home</a></section>'
  return {
    title,
    description: s?.intro,
    html: `<header><div class="navbar">${brand}${navigation(active)}${book(s?.name)}</div></header>${navigation(active, true)}
    <main>${body}</main>${footer(active, s?.name)}
    <dialog id="reel-player" aria-label="Reel player">
      <button class="reel-close" aria-label="Close reel">${icon('close')}</button>
      <div class="reel-profile" hidden>
        <img src="/images/profile.jpg" alt="" loading="lazy">
        <div><strong>@socialmyevents</strong><span class="reel-audio"></span></div>
        <a class="button" href="${instagram}" ${external}>View profile</a>
      </div>
      <div class="reel-frame"></div>
      <div class="reel-social-actions" hidden>
        <a class="inline-link reel-more" href="${instagram}reels/" ${external}>View more on Instagram ${icon('upRight')}</a>
        <div class="reel-interactions">
          <a class="reel-engagement" ${external}>${icon('about')} Likes &amp; comments</a>
          <button class="reel-copy" type="button">${icon('upRight')} <span aria-live="polite">Copy link</span></button>
        </div>
      </div>
      <a class="inline-link reel-original" ${external} hidden>Open on Instagram ${icon('upRight')}</a>
    </dialog>
    <dialog id="zoom" aria-label="Wedding photograph"><button class="close-photo" aria-label="Close photograph">${icon('close')}</button><img alt=""><button class="previous-photo" aria-label="Previous photograph">${icon('next')}</button><button class="next-photo" aria-label="Next photograph">${icon('next')}</button></dialog>`,
  }
}
