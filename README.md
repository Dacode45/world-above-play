# The World Above: play site

This repo publishes https://dacode45.github.io/world-above-play/ for The World Above, a parkour game for the Meta Horizon contest.

- `/` is the newest build of the game: a three.js page that runs the game's Horizon scripts in a browser.
- `/video.html` shows the course bot playing the whole course on that build, with the commits, the build time and the gate result.

The workflow `.github/workflows/site.yml` checks the game's two repos every 10 minutes. When either one has a new commit, it runs their gate, builds the page and deploys it to GitHub Pages, in about 3 minutes, and its run ends there. Then the workflow `.github/workflows/video.yml` records the video, which takes about 1 hour 45 minutes at 1280x720, and deploys the site again with it. When a step fails, the last good site stays up and both pages show a red banner. A manual run of another branch or commit runs every step but publishes nothing.

The game's source is private. This repo holds only the workflow and its helper files. The play page bundles the game's scripts and graphics, so anyone can read them there.

The third-party art and sound are CC0. The list of sources is at https://dacode45.github.io/world-above-play/assets/cc0/ATTRIBUTION.md.
