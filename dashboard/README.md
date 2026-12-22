# Portfolio dashboard

Visitor stats and contact messages for the portfolio, kept in a Google Sheet you own. It costs nothing. Anyone who has your secret dashboard link can open it, so share that link only with people you trust.

- `Code.gs` receives visits and messages from the website, and gives the dashboard its data.
- `public/dashboard.html` is the page you look at. It goes live with the site.

## Set it up (about 10 minutes, once)

Use your personal Gmail, because replies are sent from whichever account you use here.

1. Open [sheets.new](https://sheets.new) and name the sheet "Portfolio dashboard".
2. Choose **Extensions > Apps Script**.
3. Delete what's in `Code.gs` and paste in this folder's `Code.gs`.
4. Click **+ > HTML**, name it exactly `Dashboard`, and paste in `public/dashboard.html`. Save.
5. Pick `setup` in the function list, click **Run**, and allow the permissions. Google warns that the app isn't verified, which is expected because you are its only developer. The sheet now has two new tabs, Events and Messages.
6. **Deploy > New deployment > Web app.** Execute as **Me**, access **Anyone**. This is the collector. Copy its web app URL.
7. Pick `newLink` in the function list and click **Run**. The log shows your secret dashboard link. Bookmark it, and never put it in this repo, which is public.
8. Pick `newSendCode` and click **Run**. The log shows the code the dashboard asks for, once per device, before it sends an email. Keep it apart from the link.
9. Paste the collector URL (step 6) into `statsEndpoint` in `src/lib/site.ts` and into `COLLECTOR` in `public/dashboard.html`, then deploy the site.
10. On each of your own devices, open the site once with `?me=1` at the end of the address, so your visits aren't counted. `?me=0` undoes it.

The collector URL is public by design, since the website has to reach it. Opened in a browser by anyone else, it only says "Nothing to see here."

## Who can open it

Anyone with the full link, including the part after `#`, can see the stats, read messages with the senders' names and email addresses, archive them and edit notes. They can't send email as you without the send code.

If the link gets out, run `newLink` again. That makes a new link and the old one stops working straight away.

There is also an optional private version that can send replies directly: deploy the script again as **Me**, access **Only myself**. Google often refuses to open it ("unable to open the file") in browsers signed in to several accounts.

## Changing the code later

Paste the new version in, then go to **Deploy > Manage deployments**, edit the deployment, and choose **New version**. The URL stays the same.

## What is and isn't collected

Page views, time and scroll per page, where the visit came from, time zone (used to estimate the country), language, device type, browser and window width, plus résumé downloads, projects opened, links followed and contact clicks.

There are no cookies, IP addresses or fingerprints, so a returning visitor counts as a new visit. Visitors whose browser asks not to be tracked are skipped, and so are those using some ad blockers. Treat the numbers as slightly low.

## Good to know

- New messages are emailed to you in the site's design. If that ever fails, the site falls back to the older contact form script, which sends a plain email.
- **Send reply** emails the visitor in the site's design, with a copy to you. **Preview** shows it first. Their answers arrive in Gmail.
- **Finish in Gmail** opens a plain-text draft instead. After you send it, click **Mark as replied**.
- The design lives in `Code.gs` under "Email design". `scripts/email-header.py` draws the animated header.
- A personal Gmail account can send to about 100 people a day this way. Each reply counts as two because you get a copy.
