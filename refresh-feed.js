// Rebuild the local snapshot using only the public @socialmyevents profile embed.
import { readFile, writeFile, rename } from 'node:fs/promises'
import { execFile } from 'node:child_process'
import { promisify } from 'node:util'

const get = async (url) =>
  (
    await promisify(execFile)('curl', ['--fail', '--silent', '--show-error', '--max-time', '25', url], {
      encoding: 'buffer',
      maxBuffer: 8 * 1024 * 1024,
    })
  ).stdout
const previous = JSON.parse(await readFile('src/feed.json', 'utf8'))
const profile = 'https://www.instagram.com/socialmyevents/'
const [html, page] = await Promise.all([get(profile + 'embed/'), get(profile)])
const match = html.toString().match(/"contextJSON":("(?:[^"\\]|\\.)*")/)
if (!match) throw Error('Instagram did not return a public embed. Keeping the existing feed.')
const { context } = JSON.parse(JSON.parse(match[1]))
if (context.username !== 'socialmyevents' || !context.graphql_media?.length)
  throw Error('Profile unavailable')
const posts = context.graphql_media.slice(0, 6).map((row) => row.shortcode_media)
const following = page.toString().match(/([0-9,]+) Following,/i)
const snapshot = {
  username: context.username,
  posts: Number(context.posts_count),
  followers: Number(context.followers_count),
  following: following ? Number(following[1].replaceAll(',', '')) : previous.following,
  media: posts.map((p, i) => {
    if (!/^[\w-]+$/.test(p.shortcode)) throw Error('Unexpected Instagram post ID')
    return {
      id: p.shortcode,
      video: Boolean(p.is_video),
      cover: '/images/ig-' + i + '.jpg',
      likes: Number(p.edge_liked_by?.count ?? 0),
      comments: Number(p.edge_media_to_comment?.count ?? 0),
      caption: p.edge_media_to_caption?.edges[0]?.node.text.split('\n')[0] || 'Social My Events',
    }
  }),
}

const images = await Promise.all(
  [context.profile_pic_url, ...posts.map((p) => p.display_url)].map(async (url) => {
    const { hostname, protocol } = new URL(url)
    if (protocol !== 'https:' || !/\.(cdninstagram\.com|fbcdn\.net)$/.test(hostname))
      throw Error('Unexpected image URL')
    const bytes = await get(url)
    if (bytes[0] !== 255 || bytes[1] !== 216) throw Error('Missing JPEG from Instagram')
    return bytes
  }),
)
const files = ['/images/profile.jpg', ...snapshot.media.map((p) => p.cover)].map(
  (file) => 'public' + file,
)
files.push('src/feed.json')
images.push(JSON.stringify(snapshot, null, 2) + '\n')
for (const [i, file] of files.entries()) await writeFile(file + '.tmp', images[i])
for (const file of files) await rename(file + '.tmp', file)
console.log('Saved', posts.length, 'public @socialmyevents posts')
