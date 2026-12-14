const icons = {
  whatsapp:
    '<path d="M20.8 11.8a9 9 0 0 1-13.3 8l-5 1.4 1.4-4.9a9 9 0 1 1 16.9-4.5Z"/><path stroke="none" fill="currentColor" d="M8.3 6.9q-.5 0-1 .6c-2 2.3.8 5.6 2.3 7 1.8 1.6 5.7 3.6 7 1q.5-1.2.1-1.5l-2.3-1.1q-.3-.1-.6.3l-.9 1q-2.5-1-3.6-3.2l.8-1q.2-.4 0-.7L9.2 7q-.1-.1-.9-.1Z"/>',
  instagram:
    '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4.2"/><circle cx="17.4" cy="6.8" r=".5"/>',
  next: '<path d="M3 12h18m-7-7 7 7-7 7"/>',
  upRight: '<path d="M5 19 19 5M6 5h13v13"/>',
  down: '<path d="M12 3v18m-7-7 7 7 7-7"/>',
  chevron: '<path d="m6 9 6 6 6-6"/>',
  home: '<path d="m3 10 9-7.5 9 7.5v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1Z"/>',
  services: '<path d="M10 4q0 8 8 9-8 1-8 9-1-8-8-9 7-1 8-9ZM19 2v6m-3-3h6"/>',
  feed: '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M3 15h18M9 3v18M15 3v18"/>',
  reel: '<rect x="3" y="3" width="18" height="18" rx="4"/><path d="M3 9h18M7 3l4 6m2-6 4 6m-7 3 5 3-5 3Z"/>',
  about: '<path d="M12 21C7 17 2 13 2 8a5.5 5.5 0 0 1 10-3 5.5 5.5 0 0 1 10 3c0 5-5 9-10 13Z"/>',
  contact:
    '<path d="M4 17a9.5 9.5 0 1 1 4 3l-6 2Z"/><path d="M8 12h.1m4 0h.1m4 0h.1" stroke-width="2.8"/>',
  close: '<path d="m5 5 14 14M5 19 19 5"/>',
  burst: '<path d="M12 1v22M1 12h22M4 4l16 16M4 20 20 4"/>',
  reviews: '<path d="m12 2 3 6.3 7 1-5 5 1.2 7L12 18l-6.2 3.3 1.2-7-5-5 7-1Z"/>',
}
export const icon = (name) =>
  `<svg class="icon ${name}" aria-hidden="true" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" fill="none">${icons[name]}</svg>`

export const heart = `<svg class="heart" viewBox="0 0 112 92" aria-hidden="true"><path d="M54 80C36 67 -8 24 8 14Q24 2 48 43C50 25 83 -4 98 8C118 25 70 61 52 85C44 76 20 57 8 32M48 44Q39 21 23 13M58 74Q88 40 95 26"/></svg>`
