---
name: noonwild-story
description: Research, write, illustrate and submit one Basin Expeditions journal story in Noon Travel's house format (explorer story plus how to travel it today, with cited hotel and destination images). Use for "write a story", "publish today's story", or the daily story run.
---

# Basin Expeditions story

Produces one finished story for noonwild.com: a Markdown file in `src/content/stories/`, its images, and a pull request for Chas to approve. The site is Astro, hosted on Netlify; merging to `main` publishes it.

Read before writing: `references/format.md` (structure and voice, modeled on noontravel.com/stories) and `references/images.md` (where images come from and how to credit them). `STORY-GUIDE.md` at the repo root lists the front-matter fields.

## Workflow

1. **Set up.** Work in the noonwild repo. `git pull`, then `npm install` if `node_modules` is missing.

2. **Pick the format, then the topic.** Stories come in three formats, mixed through the week:
   - **Explorer story** (the default, about 4 days a week): a real person at a real place, as below.
   - **Hotel spotlight** (category `Hotels`, about 2 days a week): the whole story is one property, in Noon's "White Elephant Aspen" format: what you see when you arrive, what makes it unique and why, the rooms and which one to ask for, food and drink, and what you can do from it. Prefer a hotel on one of the 12 trips (`src/data/itineraries.ts`) that has no story of its own yet, and set `trip:` to that trip. A short true story of who built it or why it is where it is is welcome, with two sources, but no explorer is required.
   - **Expedition news** (category `News`, about 1 day a week, only when there is real news): one recent piece of news in expedition travel, such as a new lodge or ship opening, a new route or season, a park rule or permit change, a species comeback or a record. It must be announced or have happened in the last 30 days (or open in the next few months), and be confirmed by the primary source (the operator, hotel, park, ministry or scientific body) plus one reputable outlet. No rumors. Say what happened with one exact date, why it matters to a traveler, and how to go, and link the nearest trip with `trip:` if one fits. 800 to 1,500 words.
   - To choose: look at the categories of the last five stories (published and open pull requests). Never run the same non-explorer format two stories in a row, and never go more than three stories without one. If there is no real news, do a hotel spotlight or an explorer story instead of forcing it.

   For an explorer story, pick the topic in this order:
   - A story the user named.
   - The oldest story in `src/content/stories/` with `draft: true` (a "Coming soon" card). Replace its stub.
   - Otherwise write about a place on one of our expeditions (`src/data/expeditions.ts`; day-by-day stops and hotels in `src/data/itineraries.ts`). Count the stories each trip already has, published and in open pull requests, and pick a trip with the fewest. Do not repeat the trip of the last three stories. The place must be a real stop on that trip, not just the same country, and the hotel section should lead with the hotels on that trip. Set `trip: <slug>` in the front matter so the story links to the trip page.
   - Use demand signals to choose which stop and which angle, best first: Google Search Console queries for noonwild.com (if that connector is available: look for queries with impressions but no matching story), Apify trend results (if the Apify connector is available: Google Trends or Instagram/TikTok hashtag scrapers on luxury safari, expedition cruise, national park and explorer terms), then a web search for what luxury travel media are covering this month. Also skim noontravel.com/stories for what Noon is publishing, and do not duplicate Noon or an existing Basin Expeditions story.
   - Every explorer story must pair **a real place travelers can book today** with **a real person who went there first and did something surprising** (explorer, naturalist, writer, scientist). Prefer lesser-known, entertaining figures over famous ones. Avoid figures whose legacy is mainly violence or exploitation.
   - For an explorer story, choose the category (Destination guide, Explorer stories, Expert advice) and keep a mix across the week: about half the stories should go deep on the properties (what they offer, what makes each unique), and half should be story-led with light hotel mentions. See the depth table in `references/format.md`.

3. **Refresh the voice.** Fetch two recent stories from https://noontravel.com/stories and skim them so the draft matches Noon's current tone.

4. **Research.** Keep a fact table as you go (claim, source 1, source 2).
   - Historical facts: two independent sources each (encyclopedias, historical societies, museums, university or government pages). One source only: soften ("according to...") or cut.
   - Practical facts (seasons, roads, permits, prices): official sources first (national park services, tourism boards, permit offices).
   - Hotels and lodges: the property's own site plus Forbes Travel Guide or the MICHELIN Guide. Use real, operating properties only. Include specs Noon likes: room or suite count, rating or award, opening or renovation year.
   - Never invent quotes, numbers, dates or partnerships.

5. **Write** the story to `src/content/stories/<slug>.md` following `references/format.md`. Slug: lowercase, hyphenated, matches the title's search phrase. Set `region` to a value already listed under the right world region in `src/data/destinations.ts` (e.g. `United States`, `Kenya`). If the place is new, add its name to that region's `regions` list in the same PR; otherwise the site creates a stray destination section just for it.

6. **Images.** Do not reuse any photo already on the expedition pages (`src/data/photos.ts`, `trip-photos.ts`, `journal.ts`) or in another story. Source 3 to 6 images per `references/images.md`: a hero, one per hotel, one or two of the place or the historical figure. Save them to `public/img/` or hotlink per that file, and add the credit in each caption.

7. **Check.**
   - `npm run build` must pass.
   - Re-read the draft against the fact table; every number and date must trace to a source in `sources`.
   - No em dashes anywhere in the story. Use commas, colons or full stops.
   - Set `draft: false`, set `date` to today, set `featured: true` only if asked (and set the previous featured story to false).

8. **Submit for Chas's review. Never publish without it.** Create branch `story/<slug>`, commit, push, and open a pull request titled `Story: <title>`. In the PR body include: a two-line summary, the fact table, the image list (file, source page, credit), and anything uncertain. Do not merge. Chas approves by merging, which publishes the story.
   - Open the PR with the GitHub API (this works through the session's git proxy even when `gh` is not logged in):
     ```bash
     curl -sS -X POST -H "Content-Type: application/json" -H "Accept: application/vnd.github+json" \
       https://api.github.com/repos/chasarnold1824/noonwild/pulls -d @pr.json
     ```
     with `pr.json` = `{"title": "...", "head": "story/<slug>", "base": "main", "body": "..."}`. Netlify builds a deploy preview for the PR so Chas can see the page before merging.
   - If GitHub access fails, save the files and report exactly what to upload.
   - Only push straight to `main` if Chas has explicitly switched the run to auto-publish.

9. **Ask Chas to review.** End the run with a message to him that contains: the title, the dek, the Netlify preview link (`https://deploy-preview-<PR number>--jocular-puffpuff-d74380.netlify.app/stories/<slug>/`), the PR link, and a short list of anything he should check (unverified facts, images you could not see, judgment calls). Ask him to reply "approve" or with changes. He approves by merging the PR; if he asks for changes, edit the same branch.
