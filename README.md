# Poteto Dictionary

Open index.html directly. It includes the styles, scripts, illustration and dictionary for offline reading. Refresh an open page after an update.

This private reader adapts the HTML, JavaScript and illustration from https://potetodictionary.com/. Original lists by @poteto.

Press / to search and Escape to close search. All sources are visible by default. Check @poteto only to narrow the list.

## Updates on Windows

Run python sync.py to download https://potetodictionary.com/api/words using Windows curl and rebuild words.js and index.html. The Windows scheduled task named Poteto Dictionary Sync runs hourly on Old-God while signed in. Other computers need their own schedule. Updates stay local and do not commit or push.

A failed download, invalid entry or missing existing term stops the update. Check Task Scheduler for a nonzero last result. Review upstream removals or renames manually.

Edit template.html, book.css or book.js and run python sync.py --offline to rebuild from the saved data.
