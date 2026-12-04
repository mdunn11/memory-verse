# Memory Verse

A browser app for memorizing Scripture. Choose from **Faith & Trust**, **Prayer & Peace**, **Love & Kindness**, **Hope & Courage**, and **Wisdom & Guidance**. Each plan has 20 full King James Version verses, with three days per verse to read, recall, and review. You can move through the days at your own pace. The **Read in your Bible** link opens the current passage at Bible Gateway, where readers can choose another translation. The app uses KJV text from [the standardized 1769 edition from eBible.org](https://ebible.org/find/show.php?id=eng-kjv).

## Run locally

Open `index.html` in a browser. The app has no dependencies or build step. Each plan's current day is saved in browser storage when available. For consistent saved progress across visits, use the same hosted URL or serve the folder over local HTTP.

## Host on GitHub Pages

Commit these files at the root of a GitHub repository. In **Settings → Pages**, choose **Deploy from a branch**, then select your default branch and **/ (root)**. The app uses relative asset paths, so it can run under the repository's Pages URL.

## Edit the plans

The verse references and text are in `plans.js`. Keep 20 entries in each plan to preserve the 60-day schedule. Give each new plan a unique ID so its saved position stays separate.

## Ministry design update

The tool is presented as **Hide His Word in Your Heart**, with self-hosted Great Vibes, Montserrat and Lato fonts, a compact blush header, and a verse card coordinated with the ministry Resources page. Font licenses are in `assets/fonts/`.

The five existing plans, KJV text, Bible Gateway links and `memory-verse-progress-v1` browser-storage key are retained. The day-position indicator shows where the visitor is in a plan; it does not certify memorization or completion. Three-day practice phases are labeled Read, Recall and Review.
