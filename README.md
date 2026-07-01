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

### One-time setup (Vercel)

1. Go to [Web3Forms](https://web3forms.com) and sign up with `ashikul005@gmail.com`
2. Copy your **Access Key**
3. In [Vercel Dashboard](https://vercel.com) → your project → **Settings** → **Environment Variables**
4. Add:
   - **Name:** `WEB3FORMS_ACCESS_KEY`
   - **Value:** your access key from step 2
5. **Redeploy** the project (Deployments → ⋯ → Redeploy)

After redeploying, completing the form on [date-eta-murex.vercel.app](https://date-eta-murex.vercel.app/) will email you the date type, food choice (if any), and selected day.

### Local testing

```bash
cp .env.example .env.local
# Add your WEB3FORMS_ACCESS_KEY to .env.local
vercel dev
```
