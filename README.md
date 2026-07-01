# Date Invitation Website 💕

A romantic, interactive website to ask your special someone on a date.

## Features

- Love-themed design with hearts and roses
- "Will you go on a date with me?" with a playful runaway **No** button
- Three date options: Movie Date, Home Movie Date, Food Date
- Calendar to pick a date
- Congratulations page with falling flowers and hearts

## How to Use

### Open locally

1. Open `index.html` in any web browser (double-click the file).

### Share with your wife

**Option 1 — Same WiFi:** Run a local server and share your computer's IP:

```bash
cd "/Users/ashik/Personal Work/Date"
python3 -m http.server 8080
```

Then send her: `http://YOUR_IP:8080` (find your IP in System Settings → Network).

**Option 2 — Deploy online (free):** Upload this folder to [Netlify Drop](https://app.netlify.com/drop) or [GitHub Pages](https://pages.github.com/) and share the link.

## Email notifications

When she confirms the date, you'll get an email at **ashikul005@gmail.com**.

Web3Forms must be called **from the browser** (their free plan blocks server-side calls).

### Setup (already done)

- Access key is in `config.js`
- Site: [date-schedule-one.vercel.app](https://date-schedule-one.vercel.app/)

**Allowed Domains is a Pro-only feature** — you don't need it on the free plan.

### If email still doesn't arrive

1. **Test the form** on your live site, then check Web3Forms → **Date Schedule** → **Submissions** tab
   - If a submission appears there but no email → check **Spam**, **Promotions**, and **Updates** in Gmail
   - If nothing appears in Submissions → open browser DevTools (F12) → Console, test again, and look for errors

2. **Verify your email** in Web3Forms → **Linked Emails** — make sure `ashikul005@gmail.com` is verified

3. **Add to contacts:** `notify@web3forms.com` so emails don't go to spam

4. If submissions show in dashboard but never arrive, your email may be on a bounce list — [contact Web3Forms support](https://web3forms.com/help?contact=true)

See [Web3Forms troubleshooting](https://docs.web3forms.com/getting-started/troubleshooting) for more help.

### Files

- `config.js` — Web3Forms access key
- `index.html` — Page structure
- `styles.css` — Romantic styling
- `script.js` — Interactions, calendar, email on confirm
