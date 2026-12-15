import { projects } from './projects.js'

const featuredPhotos = {
  '/images/work/rabhdireet.jpg': '/images/work/sourabh-and-reet-featured.webp',
  '/images/work/varungotpreettyserious.jpg': '/images/work/varun-and-preet-featured.webp',
  '/images/work/themistyrouslove.jpg': '/images/work/mihir-and-sristy-featured.webp',
  '/images/work/jabsushimetcholebhature.jpg': '/images/work/sid-and-kamna-featured.webp',
  '/images/work/nikgotme.jpg': '/images/work/nikhil-and-megha-featured.webp',
  '/images/work/akshit-khushi.webp': '/images/work/akshit-and-khushi-featured.webp',
}

// Add approved quote, rating or video fields when available.
export const reviews = projects.map(({ name, label, href, image }) => ({
  couple: name,
  label,
  href,
  poster: featuredPhotos[image] || image,
}))

export const reviewReels = [
  { id: 'DgkRXSvhH8G', image: '/images/ig-4.jpg', title: 'Rab Di Reet', audio: 'Original audio' },
  {
    id: 'DeZTlbATUoA',
    image: '/images/review-highlight.jpg',
    title: 'Client review',
    audio: 'Hamza Malik, Zain Zohaib · Alfaaz',
  },
]

export const reviewHighlight = 'https://www.instagram.com/stories/highlights/17850712923632547/'
