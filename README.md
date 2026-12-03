# Memory Verse

A browser app for memorizing Scripture. Choose from **Faith & Trust**, **Prayer & Peace**, **Love & Kindness**, **Hope & Courage**, and **Wisdom & Guidance**. Each plan has 20 King James Version verse selections, with three days per verse to read, recall, and review. You can move through the days at your own pace.

## Run locally

Open `index.html` in a browser. The app has no dependencies or build step. Each plan's current day is saved in browser storage when available. For consistent saved progress across visits, use the same hosted URL or serve the folder over local HTTP.

## Host on GitHub Pages

Commit these files at the root of a GitHub repository. In **Settings → Pages**, choose **Deploy from a branch**, then select your default branch and **/ (root)**. The app uses relative asset paths, so it can run under the repository's Pages URL.

## Edit the plans

The verse references and text are in `plans.js`. Keep 20 entries in each plan to preserve the 60-day schedule. Give each new plan a unique ID so its saved position stays separate.
