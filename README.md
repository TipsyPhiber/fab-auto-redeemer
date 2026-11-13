# Fab Auto Redeemer

A browser extension that finds free game assets and claims them for you on
**Fab (Epic Games)**, the **Unity Asset Store**, and **Superhive (Blender Market)**.

This is a modified fork of [Game Asset Auto Redeemer](https://github.com/creosB/Game-Asset-Auto-Redeemer)
by **creosB**. Changes in this fork:

- **No premium tier.** The license-key check, upgrade prompts, and locked sections are gone.
  Claim History, Fab Monthly Free, Unity Weekly Free, and the Library Index all work out of the box.
- **Firefox support** alongside Chrome / Edge / Brave.
- **Auto-pagination on Fab** — with Auto-Start on, it claims every page of results, not just the first.
- **Turbo Claim** — claims through Fab's own listing API in parallel. Much faster for big
  catalogs (e.g. all of Epic Games' free content), and it resumes where it left off.
- **"Skip" license option** — skip assets that force you to choose a license instead of
  picking one for you.
- Faster default delays (400 ms between Fab claims).

---

## Install

You don't need to build anything. Download this repo (green **Code** button → *Download ZIP*,
then unzip it) or clone it:

```bash
git clone https://github.com/TipsyPhiber/fab-auto-redeemer.git
```

### Chrome, Edge, Brave
1. Open `chrome://extensions` (Edge: `edge://extensions`).
2. Turn on **Developer mode** (top-right toggle).
3. Click **Load unpacked** and select the `fab-auto-redeemer` folder (the one containing `manifest.json`).
4. Pin the extension from the puzzle-piece menu so the icon is easy to reach.

### Firefox
1. Open `about:debugging#/runtime/this-firefox`.
2. Click **Load Temporary Add-on…** and select `manifest.json` inside the folder.
3. Firefox removes temporary add-ons when it closes, so repeat this after each restart.

To update later: `git pull` (or download the ZIP again), then click the **reload** icon on the
extension's card.

---

## How to use it

### Claim free assets on Fab
1. Log in at [fab.com](https://www.fab.com). **Claim one free asset by hand first** if you
   never have. That accepts Fab's terms on your account.
2. Open any page that lists free assets, for example:
   - All free Unreal Engine assets: <https://www.fab.com/channels/unreal-engine?is_free=1>
   - Everything Epic Games gives away: <https://www.fab.com/sellers/Epic%20Games>
3. A small pill-shaped overlay appears near the top of the page. Click it to open the panel.
4. Pick your options:
   - **License**: *Personal*, *Professional*, or *Skip*. Professional is free for free assets and
     covers more uses.
   - **Delay**: time between claims. Raise it if Fab starts rate-limiting you.
5. Press one of these:
   - **Start** claims the free assets one by one, the same way you would by clicking.
     If **Auto-Start** is on, it then moves to the next page and keeps going.
   - **⚡ Turbo Claim** claims through Fab's API, several at a time. It's the fastest option for
     a whole seller or search. If you stop it, it picks up where it left off next time.
6. Watch progress in the panel: green = claimed, red = failed, grey = skipped or already owned.

### Fab monthly free (limited-time) assets
Open the extension's **Options** page (right-click the icon → *Options*). The
**Fab Monthly Free Assets** section lists this month's limited-time freebies with **Claim Free**
buttons. Turn on **Auto-Claim Monthly Free** to have them claimed automatically. The extension
checks a few times a day and shows a notification when new ones appear.

### Unity Asset Store
1. Log in at [assetstore.unity.com](https://assetstore.unity.com).
2. Open a free-asset listing, e.g. <https://assetstore.unity.com/?free=true>.
3. Open the overlay and press **Start**. It adds each free asset to your account and moves to the
   next page by itself.
4. **Unity weekly free asset:** the Options page shows this week's giveaway and its coupon code.
   Click **Get Free Asset**, add it to your cart, and enter the code at checkout.

### Superhive (Blender Market)
1. On the Options page, click **Grant Access** under Superhive. Chrome asks for permission once.
2. Open Superhive's free products and press **Add free to cart**.
3. This only **adds items to your cart**. Go to the cart and check out yourself. Free items cost $0.

### Popup & Options
- **Popup** (click the toolbar icon): shows whether the current site is supported, plus quick links.
- **Options**: every setting, plus Claim History (searchable and exportable) and a Library Index
  of what you own on Fab and Unity.

---

## Settings

| Setting | Default | What it does |
|---|---|---|
| Auto-Start | off | Start claiming when a supported page loads (and paginate on Fab) |
| Default License (Fab) | Professional | Personal / Professional / Skip |
| Delay Between Actions (Fab) | 400 ms | Pause between claims (100–10000) |
| Max Retries | 2 | Retries per asset on failure (0–5) |
| Dialog Timeout (Fab) | 10000 ms | How long to wait for Fab's license dialog |
| Hide Owned Assets | on | Hide assets you already own while browsing Fab |
| Claim History | on | Keep a searchable log of everything claimed |
| Auto-Claim Monthly Free | off | Claim Fab's limited-time freebies automatically |
| Unity: Delay Between Products | 500 ms | Pause between Unity claims |
| Unity: Auto-Paginate | on | Move to the next Unity page when done |
| Unity: Page Navigation Delay | 10000 ms | Wait before loading the next Unity page |

---

## Troubleshooting

- **The overlay doesn't show up.** Make sure you're on a page that lists assets (not your library
  or cart), then reload the page. On Fab, the page needs to list at least one free asset.
- **Every claim fails on Fab.** Log in again, claim one asset by hand, then retry. If you're
  claiming a lot, raise the delay to 1000–2000 ms.
- **Turbo says "Login required".** Fab's `fab_csrftoken` cookie is missing. Log out and back in.
- **Firefox lost the extension.** Temporary add-ons are removed when Firefox closes. Load it again.
- **Something else.** Open DevTools (F12) → Console. The extension's log lines explain what it's doing.

---

## How it's built

Plain JavaScript, no build step, Manifest V3.

- `src/content/` runs on the store pages: it detects free cards, runs the claim flow, and draws
  the overlay UI (in a Shadow DOM so the site's CSS can't break it).
- `src/background/service-worker.js` handles notifications, the badge, monthly/weekly checks, and
  messages between pages.
- `src/options/`, `src/popup/` and `src/onboarding/` are the extension's own pages.
- `tests/` holds Playwright tests (`npm install`, then `npm test`).

---

## Credits & license

Original extension by **[creosB](https://github.com/creosB)**:
[Game-Asset-Auto-Redeemer](https://github.com/creosB/Game-Asset-Auto-Redeemer).
If it saves you time, consider [supporting the original author](https://www.buymeacoffee.com/creos).

Licensed under [CC BY-NC-SA 4.0](http://creativecommons.org/licenses/by-nc-sa/4.0/), the same
license as the original. You may share and adapt it **non-commercially**, with credit, under the
same license. See [LICENSE](LICENSE).

This project isn't affiliated with Epic Games, Fab, Unity, or Superhive. Use it at your own risk
and follow each store's terms.
