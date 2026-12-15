STAY IN CONTROL — GitHub Pages PWA setup
========================================
Target website:
https://pt401311-eng.github.io/Stay-in-control-final/

I inspected the public index.html. It is a single-page app using localStorage key
"sic_v2" and currently has no linked web-app manifest or service-worker registration.
The files in this package add those PWA pieces without replacing your existing app code.

IMPORTANT: Do not replace your current index.html with the older HTML file from an
earlier download. That could remove later features. Keep your current GitHub index.html.

1. Extract this ZIP.
2. Upload these files/folders to the ROOT of the GitHub repository
   Stay-in-control-final (the same folder that contains index.html):
     manifest.webmanifest
     service-worker.js
     icons/  (all PNG files)
3. Open index.html in GitHub and click Edit.
4. Find the viewport meta tag in <head>, then add the full contents of
   index-head-snippet.html immediately after it.
5. Find the final </body> tag at the bottom of index.html. Add the full contents
   of index-before-body-close.js immediately BEFORE </body>.
6. Commit the changes to the branch/folder currently published by GitHub Pages.
7. Wait for Pages to redeploy. Open the website in Google Chrome on Android.
8. Refresh once, then use Chrome menu (⋮) > Install app / Add to Home screen.
   If Chrome shows an in-page Install app button, you can use that too.

OFFLINE NOTES
- The service worker caches the app shell and same-origin files after the first
  successful online visit. Open the website once while online before testing offline.
- Your current app data remains in browser localStorage under the existing origin.
  Do not change the GitHub Pages URL or clear Chrome site data if you want to retain it.
- This is a client-side PWA. The service worker does not sync data to a server.
- Browser support and the exact install label vary. Chrome on Android is recommended.

TEST
- Open the URL in Chrome, not an in-app browser.
- Visit once while online and wait for it to finish loading.
- Install from Chrome menu.
- Launch from the new home-screen icon.
- Enable Airplane mode and reopen to check cached app-shell availability.
- In Chrome: Settings > Site settings > All sites > github.io can show stored site data.

The app still uses localStorage, not encrypted database storage. A PIN in the current
app is an app-level barrier and should not be treated as encryption.
