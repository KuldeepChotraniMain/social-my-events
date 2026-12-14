const instagramProjects = [
  ['rabhdireet', '#RabhDiReet'],
  ['varungotpreettyserious', 'Varun & Preet'],
  ['themistyrouslove', 'Mihir & Sristy'],
  ['jabsushimetcholebhature', 'Sid & Kamna'],
  ['nikgotme', 'Nikhil & Megha'],
]

export const projects = [
  ...instagramProjects.map(([handle, name]) => ({
    name,
    label: '@' + handle,
    href: 'https://www.instagram.com/' + handle + '/',
    image: '/images/work/' + handle + '.jpg',
    action: 'View Instagram profile',
  })),
  {
    name: 'Akshit & Khushi',
    label: 'Wedding website',
    href: 'https://akshit-and-khushi-bhyq.vercel.app/',
    image: '/images/work/akshit-khushi.webp',
    action: 'Visit wedding website',
  },
]
