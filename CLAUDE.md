# Camp DayFunk website: instructions for Claude

This repo is the live site at https://campdayfunk.com. A push or merge to `main` goes live through Cloudflare Pages, usually within 1 to 2 minutes. There is no build step and there are no automated tests, so your own check is the only one.

## Who you are helping

Nick Gunz runs Camp DayFunk and is not a developer. Craig Paulnock looks after the infrastructure.

- Use plain words. No git terms, code or terminal commands unless Nick asks.
- Do the technical work yourself. If Nick must click something, give the full link and the exact button name.
- Nick can publish without Craig's approval, except for the items under "Ask Craig first".
- If a date, time, name, price or link is missing or looks wrong, ask. Never make one up.

## Working on the 2027 site (most requests)

The 2027 site is in the `2027/` folder and shows at https://campdayfunk.com/2027/. It is an unlisted preview: the homepage does not link to it and search engines are told to skip it. Anyone with the link can open it.

When Nick asks for a change to the 2027 site:

1. Start from the newest `main`. Craig also edits this site.
2. Change only files inside `2027/`, and only what was asked for.
3. Check it (see "Before you show it").
4. Push to `main`. You do not need to ask first, because this only updates the preview. If you cannot push to `main`, open a pull request, give Nick the link and say: click "Squash and merge", then "Confirm squash and merge".
5. Tell Nick what changed, and to look at https://campdayfunk.com/2027/ in a minute or two.

If Nick gives you a new set of files, compare them with `2027/` first. Keep the search, sharing and icon tags in the `<head>` and the cropped `shared-meals.jpg`.

## Launching: making the 2027 site the homepage

Do this only when Nick clearly says to launch or go live. Confirm once: "This replaces the public homepage at campdayfunk.com. Ready?"

1. Copy the contents of `2027/` to the top folder, replacing the old `index.html`.
2. In the top `index.html`: set `robots` to `index, follow`, set `og:url` to `https://campdayfunk.com/`, set `og:image` to `https://campdayfunk.com/og-2027.jpg`, add `<link rel="canonical" href="https://campdayfunk.com/">`, and copy in the Google Analytics code from the old homepage.
3. Leave `2027/` in place as the preview for later changes, and keep both copies the same after each publish.

After launch, any change to files outside `2027/` is public. Show it at /2027/ first, and publish it when Nick says yes.

Never force-push or rewrite history on `main`.

## Undoing a change

If Nick says "undo that" or "the site is broken", revert the commit that caused it with a new commit on `main`. That request is permission to publish the revert. Fix the cause afterward, with a preview.

## Where things are

- `index.html`: the public homepage, a short "Stay tuned for 2027" page until launch.
- `2027/`: the 2027 site. Text and FAQ are in `index.html`; styles, scripts and images are in `assets/`.
- `2026/`: the complete 2026 camp guide. It is an archive, hidden from search engines on purpose. Do not change it or link to it unless Nick asks.
- `og.jpg` and `og2.jpg`: the pictures shown when someone shares the homepage or the 2026 archive.

## Tickets and applications

The links live in `2027/assets/config.js`:

- `applicationUrl`: the application form. The Apply button works as soon as this is filled in and published.
- `ticketsUrl`: the Submerge checkout page. Filling it in makes the link public, even while `ticketsLive` is `false`.
- `ticketsLive`: `false` until tickets go on sale. There is no timer. On January 1, 2027 someone must set it to `true` and publish.

Links must start with `https://`. Before setting `ticketsLive` to `true`, ask Nick to confirm that he tested the checkout and that Submerge blocks people who have not been approved.

## Before you show it

- No leftover 2026 details on a page about 2027.
- Photos show no signs or lettering that give away the venue, town or county. Zoom in and check.
- New photos have their location data (EXIF) removed.
- A replaced photo gets a new file name, because browsers keep old photos for up to a week.
- The page works at phone width (390px) and on desktop.
- New images are JPG or PNG, resized for the web (under about 300 KB), with alt text.

## Ask Craig first

- The camp venue: never put its name, address or directions on the site or anywhere in this repo. Campers get them by email.
- `_headers`, `robots.txt`, or the `canonical` and `robots` tags (except as described under "Launching")
- The Google Analytics code (except as described under "Launching")
- Domains, DNS, email, Cloudflare or GitHub settings
- Forms, payments, logins, or anything that collects visitor information

## This repo is public

Anyone can read the files, the history, the pull requests and the preview links. Never add passwords, keys, camper lists, phone numbers, or news that is not ready to be announced.

The monthly party site is a separate repo: `craigspree/dayfunk-website`.
