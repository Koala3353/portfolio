# Portfolio dashboard

Visitor stats and contact messages for the portfolio, kept in a Google Sheet you own. It costs nothing and only your Google account can open it.

- `Code.gs` receives visits and messages from the website, and sends your replies.
- `Dashboard.html` is the page you look at.

## Set it up (about 10 minutes, once)

Use your personal Gmail, because replies are sent from whichever account you use here.

1. Open [sheets.new](https://sheets.new) and name the sheet "Portfolio dashboard".
2. Choose **Extensions > Apps Script**.
3. Delete what's in `Code.gs` and paste in this folder's `Code.gs`.
4. Click **+ > HTML**, name it exactly `Dashboard`, and paste in this folder's `Dashboard.html`. Save.
5. Pick `setup` in the function list, click **Run**, and allow the permissions. Google warns that the app isn't verified, which is expected because you are its only developer. The sheet now has two new tabs, Events and Messages.
6. **Deploy > New deployment > Web app.** Execute as **Me**, access **Anyone**. This is the collector. Copy its web app URL.
7. **Deploy > New deployment > Web app** again. Execute as **Me**, access **Only myself**. This is your dashboard. Bookmark its URL.
8. Paste the collector URL (step 6) into `statsEndpoint` in `src/lib/site.ts`, then deploy the site.
9. On each of your own devices, open the site once with `?me=1` at the end of the address, so your visits aren't counted. `?me=0` undoes it.

The collector URL is public by design, since the website has to reach it. Opened in a browser by anyone else, it only says "Nothing to see here."

## If the dashboard says "unable to open the file"

That is a Google problem with browsers signed in to several accounts at once. Open the dashboard in a Chrome profile (or a private window) where your personal Gmail is the only account.

## Changing the code later

Paste the new version in, then go to **Deploy > Manage deployments**, edit both deployments, and choose **New version**. The URLs stay the same.

## What is and isn't collected

Page views, time and scroll per page, where the visit came from, time zone (used to estimate the country), language, device type, browser and window width, plus résumé downloads, projects opened, links followed and contact clicks.

There are no cookies, IP addresses or fingerprints, so a returning visitor counts as a new visit. Visitors whose browser asks not to be tracked are skipped, and so are those using some ad blockers. Treat the numbers as slightly low.

## Good to know

- Messages are also still emailed to you by the original contact form script. The two are separate, so if one fails the other still works.
- The dashboard saves your replies as sent, but answers to them arrive in Gmail.
- A personal Gmail account can send to about 100 people a day this way. Each reply counts as two because you get a copy.
