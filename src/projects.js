const instagramProjects = [
  ['rabhdireet', 'Sourabh and Reet', 'https://www.instagram.com/rabhdireet?knvt=cXJpaGo5M2dyaWJl'],
  ['varungotpreettyserious', 'Varun & Preet'],
  ['themistyrouslove', 'Mihir & Sristy'],
  ['jabsushimetcholebhature', 'Sid & Kamna'],
  ['nikgotme', 'Nikhil & Megha'],
]

export const projects = [
  ...instagramProjects.map(([handle, name, href]) => ({
    name,
    label: '@' + handle,
    href: href || 'https://www.instagram.com/' + handle + '/',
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
