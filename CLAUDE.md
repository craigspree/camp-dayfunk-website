# Camp DayFunk website: instructions for Claude

This repo is the live site at https://campdayfunk.com. A push or merge to `main` goes live through Cloudflare Pages, usually within 1 to 2 minutes. There is no build step and there are no automated tests, so your own check is the only one.

## Who you are helping

Nick Gunz runs Camp DayFunk and is not a developer. Craig Paulnock looks after the infrastructure.

- Use plain words. No git terms, code or terminal commands unless Nick asks.
- Do the technical work yourself. If Nick must click something, give the full link and the exact button name.
- Nick can publish without Craig's approval, except for the items under "Ask Craig first".
- If a date, time, name, price or link is missing or looks wrong, ask. Never make one up.

## How to make a change

1. Start from the newest `main`. Other people also edit this site.
2. Make the change on a new branch. Change only what was asked for.
3. Check it (see "Before you show it").
4. Push the branch and open a pull request. Cloudflare comments on it with a Branch Preview URL. Read the link from that comment; do not guess it.
5. Give Nick the preview link and a short list of what changed. Ask: "Want me to publish it?"
6. When Nick says yes, squash-merge the pull request into `main`. If you cannot merge, give Nick the pull request link and say: click "Squash and merge", then "Confirm squash and merge".
7. Check https://campdayfunk.com and tell Nick whether the change is there. If you cannot open the site from your session, say so and ask Nick to refresh and look.

If Nick says to publish right away without a preview, do steps 1 to 3, then push to `main`. A request to change something is not by itself a request to publish.

Never force-push or rewrite history on `main`.

## Undoing a change

If Nick says "undo that" or "the site is broken", revert the commit that caused it with a new commit on `main`. That request is permission to publish the revert. Fix the cause afterward, with a preview.

## Where things are

- `index.html`: the current homepage, a short "Stay tuned for 2027" page.
- `2026/`: the complete 2026 camp guide with its own images (schedule, packing list, FAQ, artist bios). It is an archive, hidden from search engines on purpose. Do not change it or link to it unless Nick asks.
- `images/`: images for the homepage.
- `og.jpg`, `og2.jpg` and the favicons stay in the top folder, because other sites link to them there.

To build the 2027 guide, copy `2026/index.html` as a starting point and leave the archive as it is. In the copy, set `canonical` and `og:url` to `https://campdayfunk.com/`, change `robots` to `index, follow`, and replace every 2026 date, name, price and link. In the 2026 guide the schedule exists twice, once for the screen and once for printing (`#print-schedule`); keep both the same.

## Before you show it

- No leftover 2026 details on a page about 2027.
- The page works at phone width (390px) and on desktop.
- New images are JPG or PNG, resized for the web (under about 300 KB), with alt text.

## Ask Craig first

- The camp venue: never put its name, address or directions on the site or anywhere in this repo. Campers get them by email.
- `_headers`, `robots.txt`, or the `canonical` and `robots` tags (except as described for the 2027 guide)
- The Google Analytics code
- Domains, DNS, email, Cloudflare or GitHub settings
- Forms, payments, logins, or anything that collects visitor information

## This repo is public

Anyone can read the files, the history, the pull requests and the preview links. Never add passwords, keys, camper lists, phone numbers, or news that is not ready to be announced.

The monthly party site is a separate repo: `craigspree/dayfunk-website`.
