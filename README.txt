WEATHER APP - how to install on Android
=======================================

1) PUT THE FOLDER ON A WEB SERVER (HTTPS required)
   Upload every file in this folder (keep the "icons" folder) to your host,
   e.g. https://yoursite.com/weather/
   Free options: Netlify Drop (app.netlify.com/drop), GitHub Pages, Cloudflare Pages.
   Localhost works for testing; plain http:// on a real domain does not.

2) INSTALL ON YOUR PHONE
   Open the URL in Chrome on Android -> menu (3 dots) -> "Install app"
   (or "Add to Home screen"). It then opens full-screen like a normal app,
   with its own icon, and loads instantly.

3) OPTIONAL: GET A REAL .APK / PLAY STORE APP
   Go to https://www.pwabuilder.com, paste your site's URL, choose
   Android, and download the package. It wraps your site in a real Android
   app you can sideload or upload to Google Play.

Notes
 - The 📍 button needs HTTPS and the user's permission to read location.
 - Severe weather alerts come from the US National Weather Service, so they only
   appear for US locations. Other countries show no alerts section.
 - Weather data (Open-Meteo), radar (RainViewer) and map tiles (OpenStreetMap)
   need an internet connection; the app shell itself works offline.
 - The OpenStreetMap tile server is meant for light use. If you publish
   to the Play Store with many users, switch to a paid tile provider.
 - After you change any file, bump CACHE="weather-v1" in sw.js to "weather-v2"
   so phones pick up the update.
