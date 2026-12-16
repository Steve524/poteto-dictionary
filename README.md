# Poteto Dictionary

Open index.html directly. It includes the styles, scripts, illustration and dictionary for offline reading. Refresh an open page after an update.

This private reader adapts the HTML, JavaScript and illustration from https://potetodictionary.com/. Original lists by @poteto.

Press / to search and Escape to close search. All sources are visible by default. Check @poteto only to narrow the list.

## Automatic updates

GitHub Actions checks https://potetodictionary.com/api/words hourly at minute 23 UTC, even when your PC is off. Runs can be delayed. The Sync dictionary workflow commits changes to words.js and index.html on main only when the generated files differ. Use Actions > Sync dictionary > Run workflow for a manual check.

A failed download, invalid entry or missing existing term stops the update. Review the failed run in Actions for details. Upstream removals and renames require manual review.

Run git pull --ff-only and refresh the page to read the latest version locally. To rebuild from saved data after editing template.html, book.css or book.js, run python sync.py --offline. Running python sync.py without that flag fetches fresh data locally.
