# Social My Events

Use Node 22.12 or newer. The build has no npm dependencies. All images and fonts are local.

- `npm run dev` builds the site and serves it at http://127.0.0.1:5188.
- `npm run build` regenerates the 14 pages and a 404 page under `dist/`. Run it after editing files and refresh your browser. Deploy the contents of `dist/` at the domain root.
- `npm run refresh:feed` reads the public [@socialmyevents profile](https://www.instagram.com/socialmyevents/) and its embed, saves up to six covers and post IDs, and rebuilds. It requires network access and curl. The website works from the saved snapshot without a connection to Instagram.

Feed reels play in the site’s video player. Save each original H.264/AAC MP4 in `public/videos/reels/` using its ID from `src/feed.json` as the filename, such as `DgsjPJYBAPj.mp4`. The player prefers that file when the browser supports its audio. Add a WebM version with VP8 video and Opus audio under the same ID for browsers such as VS Code’s integrated browser. Encode the WebM from the best source available without resizing it. Run `npm run build` after adding the files. If the feed is refreshed, add videos for any new reel IDs.
- `npm test` checks the generated routes, assets and WhatsApp links.

## Before going live

Client review reels in `src/reviews.js` use the same player and video directory as the Feed. Use the review reel ID for the filenames. Update the featured couple entries in `src/reviews.js` when approved quotes, ratings or video files are available. Put featured couple clips and captions in `public/videos/`.

The booking number is +91 96641 66262. Links in `src/pages.js` and the form in `public/main.js` prepare WhatsApp messages. The visitor sends the message from WhatsApp. No booking or payment is recorded on this site.

The service descriptions are in `src/services.js`. The photos and reel covers are from the public Instagram accounts supplied by the studio. The website, e-invite and save-the-date previews show the Akshit & Khushi project.
