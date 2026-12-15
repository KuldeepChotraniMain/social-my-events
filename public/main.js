const $ = (selector) => document.querySelector(selector)
const menu = $('#menu')
const toggle = $('.dropdown button')
function setOpen(open) {
  menu.hidden = !open
  toggle.setAttribute('aria-expanded', String(open))
}
toggle.addEventListener('click', () => setOpen(menu.hidden))
for (const type of ['click', 'focusin'])
  document.addEventListener(type, (e) => {
    if (!e.target.closest('.dropdown')) setOpen(false)
  })
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && !menu.hidden) {
    setOpen(false)
    toggle.focus()
  }
})

const dialog = $('#zoom')
const photos = [...document.querySelectorAll('[data-zoom] img')]
let selectedPhoto = 0
function showPhoto(index) {
  selectedPhoto = (index + photos.length) % photos.length
  const source = photos[selectedPhoto]
  const target = dialog.querySelector('img')
  target.src = source.src
  target.alt = source.alt
}
photos.forEach((img, i) =>
  img.closest('button').addEventListener('click', () => {
    showPhoto(i)
    dialog.showModal()
  }),
)
$('.next-photo').onclick = () => showPhoto(selectedPhoto + 1)
$('.previous-photo').onclick = () => showPhoto(selectedPhoto - 1)
$('.close-photo').onclick = () => dialog.close()
dialog.onclick = (e) => {
  if (e.target === dialog) dialog.close()
}
dialog.onkeydown = (e) => {
  if (e.key === 'ArrowRight') showPhoto(selectedPhoto + 1)
  if (e.key === 'ArrowLeft') showPhoto(selectedPhoto - 1)
}

const reelPlayer = $('#reel-player')
const reelFrame = reelPlayer.querySelector('.reel-frame')
const reelLink = reelPlayer.querySelector('a')
for (const link of document.querySelectorAll('[data-reel]')) {
  link.addEventListener('click', (event) => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || !reelPlayer.showModal) return
    event.preventDefault()
    const player = document.createElement('iframe')
    player.src = new URL('embed/', link.href).href
    player.title = link.getAttribute('aria-label')
    player.allow = 'autoplay; encrypted-media; fullscreen; picture-in-picture'
    player.allowFullscreen = true
    reelFrame.replaceChildren(player)
    reelLink.href = link.href
    reelLink.hidden = false
    reelPlayer.showModal()
  })
}
for (const button of document.querySelectorAll('[data-feed-reel]')) {
  button.addEventListener('click', () => {
    const poster = button.querySelector('img').src
    const label = button.getAttribute('aria-label')
    const { video: mp4, webm } = button.dataset
    const showUnavailable = () => {
      const cover = document.createElement('img')
      cover.src = poster
      cover.alt = label
      const message = document.createElement('p')
      message.setAttribute('role', 'status')
      message.textContent = 'This reel is currently unavailable.'
      reelFrame.replaceChildren(cover, message)
    }

    reelLink.hidden = true
    if (!mp4 && !webm) {
      showUnavailable()
      reelPlayer.showModal()
      return
    }

    const video = document.createElement('video')
    video.controls = true
    video.playsInline = true
    video.poster = poster
    video.setAttribute('aria-label', label)
    video.addEventListener('error', () => {
      if (reelPlayer.open && reelFrame.contains(video)) showUnavailable()
    })
    const supportsWebm = webm && video.canPlayType('video/webm; codecs="vp8, opus"')
    video.src = supportsWebm ? webm : mp4 || webm
    reelFrame.replaceChildren(video)
    reelPlayer.showModal()
    video.play().catch(() => {
      // The native controls remain available if the browser blocks autoplay.
    })
  })
}
reelPlayer.querySelector('button').addEventListener('click', () => reelPlayer.close())
reelPlayer.addEventListener('click', (event) => {
  if (event.target === reelPlayer) reelPlayer.close()
})
reelPlayer.addEventListener('close', () => {
  if (reelPlayer.open) return
  reelFrame.querySelector('video')?.pause()
  reelFrame.replaceChildren()
})

function enableSwipe(element, move) {
  let start
  element?.addEventListener(
    'touchstart',
    (e) => {
      start = e.touches[0]
    },
    { passive: true },
  )
  element?.addEventListener(
    'touchend',
    (e) => {
      if (!start || e.target.closest('video')) return
      const end = e.changedTouches[0]
      const dx = start.clientX - end.clientX
      if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(start.clientY - end.clientY)) move(Math.sign(dx))
    },
    { passive: true },
  )
}
enableSwipe(dialog, (step) => showPhoto(selectedPhoto + step))

const form = $('#inquiry')
if (form) {
  form.elements.date.min = new Date().toLocaleDateString('sv-SE')
  form.addEventListener('submit', (e) => {
    e.preventDefault()
    const data = new FormData(form)
    const message = [
      'Hi Social My Events! This is ' +
        data.get('couple').trim() +
        '. Can you share your availability and pricing?',
      data.get('eventType') && 'Event type — ' + data.get('eventType'),
      data.get('date') && 'Event date — ' + data.get('date'),
      data.get('city').trim() && 'Venue — ' + data.get('city').trim(),
      data.get('service') && 'Interested in — ' + data.getAll('service').join(', '),
      data.get('details').trim(),
    ]
      .filter(Boolean)
      .join('\n')
    location.href = 'https://wa.me/919664166262?text=' + encodeURIComponent(message)
  })
}
if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries)
      if (entry.isIntersecting) {
        entry.target.animate(
          [
            { opacity: 0, transform: 'translateY(24px)' },
            { opacity: 1, transform: 'none' },
          ],
          { duration: 600, easing: 'ease-out' },
        )
        observer.unobserve(entry.target)
      }
  })
  document.querySelectorAll('[data-reveal]').forEach((el) => observer.observe(el))
}
