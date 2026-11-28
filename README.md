# Comprehensive Exam Study Coach

A static study site (no server, no build step) that tells you what to read today, tracks your pace to the April 30 milestone, and gives you a weekly test built only from pages you have marked as read.

## Search your handouts by topic (Search tab)

1. Open the **Search** tab and tap **Add PDF handouts**. Select your handout PDFs (several at once is fine).
2. The site reads the text inside your browser and stores it on your device. Nothing is uploaded, and the PDFs never go into the GitHub repo.
3. Type a topic (for example `kernicterus`, `hot tub`, `21-hydroxylase`) and tap **Search**. You get the pages that mention it, with a snippet and the matches highlighted. More matches rank higher.
4. Tap **Open PDF at page N** to jump straight to that page (works when "Keep a copy" was ticked when adding the file).

Notes: page numbers match the PDF page, which matches "Page X of Y" in the handouts. Pages that are only pictures (much of the Pathology Atlas) can't be searched. Add files again on each device or browser you use. Wrong subject label? Change it in the file list.

## Google Calendar

In the site, open **Settings > Google Calendar**:

- **Add daily reminder / Add weekly test:** opens Google Calendar with a repeating event already filled in. Press Save.
- **Download 4-week reading plan (.ics):** puts each day's exact pages in your calendar, such as "Read Pediatrics pp. 1-10 + Anki". In Google Calendar go to **Settings > Import & export > Import** and choose the file. Re-download it whenever you fall behind. Events keep the same ids, so re-importing updates them rather than duplicating.
- For phone alerts, set a default notification in Google Calendar's settings (imported alarms may be ignored).

## Colors (Settings > Appearance)

Pick Light, Dark or Match my device, then choose an accent color (Sky blue, Mint, Lavender, Peach, Rose, Teal) or any custom color. The whole site follows your choice and it is saved on your device.

## Updating the site later

Upload the changed files to the same GitHub repo (Add file > Upload files, same names replace the old ones) and commit. GitHub Pages republishes in about a minute. Your progress, questions and stored handouts live in your browser, so updating the site does not erase them. Export a backup first if you want to be safe (Settings > Export backup).

## Using the site every day

1. **Plan tab (first time only):** type how many pages you have actually read in each subject. Everything starts at 0.
2. **Today tab:** read the pages it shows (it starts with Pediatrics pp. 1-10), then tap **Done**. Log a custom number if you read more or less.
3. **Anki:** open that subject's deck in Anki, learn the new cards that match the pages you just read, then clear all due reviews. Log the counts on the Today tab.
4. **Practice:** answer a few questions and log them.
5. **Weekly test (Weekly test tab):** only asks about pages you have read. Re-read the page shown for anything you miss.
6. **Progress tab:** score history, weakest subjects, and the questions you keep missing.

## Where to upload questions

Open the **Questions** tab in the site. Three ways:

- **Type one in:** pick the subject and handout page, enter the question and four options, mark the correct one, tap *Add question*.
- **Upload a file:** choose a `.json` file containing a list of questions.
- **Paste a list:** paste the same JSON into the box and tap *Import pasted list*.

Questions you add are saved in your browser and show up in tests once you have read that page. File format:

```json
[{"s":"peds","p":12,"q":"Question?","o":["A","B","C","D"],"a":0,"w":"Why A is right"}]
```

`s` = subject id, `p` = handout page, `q` = question, `o` = options, `a` = number of the correct option (0 is the first), `w` = explanation. Subject ids are listed on the Questions tab.

Built-in questions live in `data/questions.js` (see *Adding questions* below).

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

- **Calendar (most reliable):** Settings > Google Calendar buttons, or *Download calendar reminders (.ics)* for Apple/Outlook. They create a daily reading reminder and a weekly test reminder.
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

## Files in this folder

- `index.html`: the whole app
- `data/plan.js`, `data/questions.js`: subjects and built-in questions
- `vendor/`: the PDF.js reader (Apache 2.0 license included), so nothing loads from outside sites
- `.github/workflows/reminders.yml`: optional GitHub reminder issues
