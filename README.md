# Comprehensive Exam Study Coach

A static study site (no server, no build step) that tells you what to read today, tracks your pace to the April 30 milestone, and gives you a weekly test built only from pages you have marked as read.

## Put it on GitHub Pages

1. On github.com click **New repository**, name it (e.g. `study`).
2. Unzip this folder and upload **all** of it, including the hidden `.github` folder and `.nojekyll`. (On macOS, press Cmd+Shift+. in Finder to show hidden folders. Or use git: `git init && git add -A && git commit -m "site" && git remote add origin <url> && git push -u origin main`.)
3. Repo **Settings > Pages > Build and deployment**: Source = *Deploy from a branch*, Branch = `main`, folder `/ (root)`. Your site appears at `https://<username>.github.io/<repo>/` in a minute or two.
4. Open the site on your phone and use *Add to Home Screen*.

## Important: copyright and privacy

The questions in `data/questions.js` are written in new wording, but the facts come from your Topnotch handouts, whose terms forbid sharing them. GitHub Pages on a free account requires a **public** repo. Choose one:

- **Private repo** (Pages on private repos needs a paid GitHub plan), or
- **Public repo without the question bank**: delete `data/questions.js` content (keep `window.QS = [];`), then load the questions on each device from the site's **Settings > Import questions** (keep a JSON copy of the bank on your own devices only).

Your progress is stored only in your browser (localStorage). Nothing is sent anywhere.

## Reminders

- **Calendar (most reliable):** Settings > *Download calendar reminders (.ics)*, then open it on your phone. It creates a daily reading alarm and a weekly test alarm.
- **GitHub Action:** `.github/workflows/reminders.yml` opens a "Study today" issue each morning (07:00 Philippine time) and a "Weekly test day" issue on Sundays, so GitHub emails or pushes you. Edit the `cron` lines to change times (they are UTC). Make sure notifications are on for your repo. GitHub pauses scheduled workflows on public repos after 60 days without repo activity.
- **Browser notifications:** work only while the site is open in a tab.

## Adding questions

Append lines to the end of `data/questions.js` (keeps old ids stable):

```js
Q("peds", 30, "Question text?", ["A","B","C","D"], 2, "Why C is right.");
```

Arguments: subject id (see `data/plan.js`), handout page, question, options, index of the correct option (0-3), explanation. A question appears in tests only after you have read up to that page (or if you tick *Include unread pages*).

## Current question coverage

- Pediatrics pp. 2-26 (55 questions)
- Microbiology Super Table, pp. 1-29 (60 questions; same pagination in the original and UPDATED files)
- Pathology Addendum (3 questions)

All other subjects still need questions. Ask Claude to write the next batch as you reach them.
