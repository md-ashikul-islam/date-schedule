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

Web3Forms must be called **from the browser** (their free plan blocks server-side calls from Vercel).

### Setup

1. Your access key is in `config.js` (already configured)
2. In [Web3Forms Dashboard](https://web3forms.com) → **Date Schedule** → **Settings**
3. Under **Allowed Domains**, add: `date-eta-murex.vercel.app`
4. Push to GitHub and **redeploy on Vercel**

After redeploying, the Web3Forms usage counter should go above 0/250 when she confirms a date. Also check your spam folder for the first email.

### Files

- `config.js` — Web3Forms access key (browser-side)
- `index.html` — Page structure
- `styles.css` — Romantic styling
- `script.js` — Interactions, calendar, email on confirm
