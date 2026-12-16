# Camp DayFunk website: instructions for Claude

This repo is the live site at https://campdayfunk.com. A push or merge to `main` goes live through Cloudflare Pages, usually within 1 to 2 minutes. There is no build step and there are no automated tests, so your own check is the only one.

## Who you are helping

Nick Gunz runs Camp DayFunk and is not a developer. Craig Paulnock looks after the infrastructure.

- Use plain words. No git terms, code or terminal commands unless Nick asks.
- Do the technical work yourself. If Nick must click something, give the full link and the exact button name.
- Nick can publish without Craig's approval, except for the items under "Ask Craig first".
- If a date, time, name, price or link is missing or looks wrong, ask. Never make one up.

## Working on the 2027 site (most requests)

The 2027 site launched as the public homepage on December 15, 2026. There are two copies: the homepage (top `index.html`, `assets/` and `og-2027.jpg`) and the preview in `2027/`, at https://campdayfunk.com/2027/. The preview is unlisted: the homepage does not link to it and search engines are told to skip it. Anyone with the link can open it.

When Nick asks for a change to the 2027 site:

1. Start from the newest `main`. Craig also edits this site.
2. Change only files inside `2027/`, and only what was asked for.
3. Check it (see "Before you show it").
4. Push to `main`. You do not need to ask first, because this only updates the preview, not the homepage. If you cannot push to `main`, open a pull request, give Nick the link and say: click "Squash and merge", then "Confirm squash and merge".
5. Tell Nick what changed, and to look at https://campdayfunk.com/2027/ in a minute or two. Say that the homepage has not changed yet, and ask if he wants it published there.

If Nick gives you a new set of files, compare them with `2027/` first. Keep the search, sharing and icon tags in the `<head>` and the cropped `shared-meals.jpg`.

## Publishing a change to the homepage

Any change to files outside `2027/` is public. Show it at /2027/ first, and publish it when Nick says yes.

1. Make the same change in the top copy: `2027/index.html` to `index.html`, and `2027/assets/` to `assets/`.
2. Do not copy `2027/index.html` over the top `index.html` as a whole file. The `<head>` differs on purpose: the homepage has `robots` set to `index, follow`, a `canonical` tag, sharing addresses without `/2027/`, and the Google Analytics code. The preview has `noindex, nofollow` and no analytics.
3. After publishing, those `<head>` lines should be the only difference between the two copies.

Never force-push or rewrite history on `main`.

## Undoing a change

If Nick says "undo that" or "the site is broken", revert the commit that caused it with a new commit on `main`. That request is permission to publish the revert. Fix the cause afterward, with a preview.

## Where things are

- `index.html`, `assets/` and `og-2027.jpg`: the public homepage (the 2027 site).
- `2027/`: the preview copy of the 2027 site. Text and FAQ are in `index.html`; styles, scripts and images are in `assets/`.
- `2026/`: the complete 2026 camp guide. It is an archive, hidden from search engines on purpose. Do not change it or link to it unless Nick asks.
- `og.jpg` and `og2.jpg`: the pictures shown when someone shares the 2026 archive.

## Tickets and applications

The links live in `assets/config.js` (the homepage) and `2027/assets/config.js` (the preview). Campers only see a change once it is in `assets/config.js`:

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
- `_headers`, `robots.txt`, or the `canonical` and `robots` tags
- The Google Analytics code
- Domains, DNS, email, Cloudflare or GitHub settings
- Forms, payments, logins, or anything that collects visitor information

## This repo is public

Anyone can read the files, the history, the pull requests and the preview links. Never add passwords, keys, camper lists, phone numbers, or news that is not ready to be announced.

The monthly party site is a separate repo: `craigspree/dayfunk-website`.
