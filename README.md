# Poteto Dictionary

Open index.html directly. It includes the styles, scripts, illustration and dictionary for offline reading. Refresh an open page after an update.

This private reader adapts the HTML, JavaScript and illustration from https://potetodictionary.com/. Original lists by @poteto.

Select one or more categories to see terms in any of them. Select again to remove a category, or choose All terms to reset. Sort by category, A–Z or Z–A. Select a term to see its full definition and related terms. Saved terms stay in this browser when local storage is available. Press / to search and Escape to clear search. All sources are visible by default. Choose a source to narrow the list. Uncredited means the feed did not name an author.

Use Add term to record a term, category, author and optional original link. Select a personal term and choose Edit to correct it. Personal terms live in data/personal.js, separate from the daily feed. Keep index.html and the data folder together.

## Sync personal terms

1. Pull the latest changes and refresh index.html in desktop Chrome or Edge.
2. Use Add term or Edit. On the first save, select data/personal.js in this checkout and allow writing. If you previously used browser storage, use Import browser terms in that same browser and file location. Saving also imports those terms. Existing IDs in the repo take priority.
3. Review the authors and links in git diff -- data/personal.js before sharing. Run git add data/personal.js, git commit -m "Update personal terms" and git push.
4. On another device, pull the same branch and refresh the page. No rebuild is needed.

Other browsers can read the file. Bookmarks remain local. A save never pushes to GitHub.

## Automatic updates

GitHub Actions checks https://potetodictionary.com/api/words daily at 00:23 UTC, even when your PC is off. Runs can be delayed. The Sync dictionary workflow commits changes to data/words.js and index.html on main only when the generated files differ. Use Actions > Sync dictionary > Run workflow for a manual check.

A failed download, invalid entry or missing existing term stops the update. Review the failed run in Actions for details. Upstream removals and renames require manual review.

Run git pull --ff-only and refresh the page to read the latest version locally. To rebuild from saved data after editing src/template.html, src/book.css or src/book.js, run python sync.py --offline. Running python sync.py without that flag fetches fresh data locally.
