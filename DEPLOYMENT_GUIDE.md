# NE Cleaning Services — Deployment Guide

> **You are on the Netlify "How should NEcleaningservice be built?" screen.**
> See **Solution** at the bottom of this page — it's a 2-minute fix.

---

## 🎯 Overview

| Item | Value |
|------|-------|
| **Domain** | `necleaningservices.in` |
| **Hosting** | Netlify — free forever |
| **Build command** | *(none — leave blank)* |
| **Publish directory** | `.` (the repo root) |
| **Contact email** | `info@necleaningservices.in` |
| **Phone** | 7896414474 |
| **Cities** | Bangalore & Guwahati |

This is a **plain static HTML website**. There is no React, no Node, no build step.
Netlify only needs to know *which folder to serve* — that's it.

---

## 🚀 Recommended: Deploy Without GitHub (drag & drop, 2 minutes)

This avoids the whole "framework" screen you're stuck on.

1. Go to **[app.netlify.com](https://app.netlify.com)** → log in
2. Click **"Add new site"** → **"Deploy manually"** (the option at the bottom of the dropdown)
3. A dashed upload box appears. Open your `website` folder in File Explorer
4. Select **everything inside** the `website` folder — all HTML files, plus the `css`, `js`
   and `images` folders — and drag them into the box
   - ⚠️ Drag the **contents**, not the `website` folder itself
   - If you see `index.html` sitting directly at your site root, you did it right
5. Wait ~20 seconds. Your site is live at `https://random-name-123.netlify.app`
6. Rename it: **Site configuration → Site details → Change site name** → `necleaningservices`
   → your site becomes `https://necleaningservices.netlify.app`

**Done.** No build settings, no framework detection, no pull requests.

---

## 🔧 If You Want to Keep Using GitHub

You already have the repo `ne-cleaning-services/NEcleaningservice`, so this works too.

### The fix for the screen you're on

On **"How should NEcleaningservice be built?"**, look at the bottom of that page.
There is a **"Configure manually"** / **"tell us yourself"** link. Click that — *not* the
"Set up with an agent" box.

Then fill in exactly:

| Field | Value |
|-------|-------|
| **Build command** | *(leave empty)* |
| **Publish directory** | `.` |
| **Base directory** | *(leave empty)* |
| **Functions directory** | *(leave empty)* |

Click **Deploy**. Your repo already contains the `netlify.toml` that sets
`publish = "."` and `command = ""`, so Netlify can detect the correct settings
automatically once the manual config is saved.

### Why "Set up with an agent" is the wrong choice here

That option makes Netlify's agent read your repo, invent a build config, and open a
**pull request** for you to merge. For a static HTML site it adds steps and risk for zero
benefit — there is nothing to build. Skip it.

### Make sure the repo is the site root, not a nested folder

Check your GitHub repo `NEcleaningservice`. When you open it, you must see:

```
index.html
house-cleaning.html
pest-control.html
office-cleaning.html
commercial-cleaning.html
contact.html
thank-you.html
404.html
netlify.toml
_redirects
css/
js/
images/
```

If instead you see a single folder (e.g. `website/` or `NEcleaningservice/`) containing
those files, then set **Publish directory** to `website` (or whatever that folder is
named) instead of `.`.

---

## 📧 Step: Turn On Contact Form Emails

This is the step people forget — without it, submissions are saved but **no email
arrives**.

1. Netlify dashboard → your site → **Forms**
2. You should see **6 forms**:
   - `homepage-quote`
   - `house-cleaning`
   - `pest-control`
   - `office-cleaning`
   - `commercial-cleaning`
   - `general-contact`
3. Go to **Site configuration → Notifications → Emails and webhooks → Add notification**
4. Choose **"Form submission notification"**
5. Set **Email to notify** → `info@necleaningservices.in`
6. Select **all 6 forms** → Save

**Test it:** submit the form on your live site. You should land on the *Thank You* page
and receive an email within 1–2 minutes. (Check spam the first time.)

> **Free tier:** 100 form submissions/month, resets on the 1st. Submissions are always
> viewable in the **Forms** tab even after the monthly email limit is reached.

---

## 🌐 Step: Connect Your Domain `necleaningservices.in`

1. **Site configuration → Domain management → Add a domain**
2. Enter `necleaningservices.in` → **Verify**
3. Netlify shows you two things to do at your registrar:
   - **Option A (recommended):** change your domain's **nameservers** to Netlify's
     (`dns1.p01.nsone.net`, `dns2.p01.nsone.net`, `dns3.p01.nsone.net`, `dns4.p01.nsone.net` — use the exact ones Netlify shows you)
   - **Option B:** keep your registrar's DNS and add an **A record** `@ → 75.2.60.5`
     plus a **CNAME** `www → your-site.netlify.app`
4. Wait for propagation (30 min – 24 hrs)
5. Netlify auto-issues a **free SSL certificate** — your site becomes `https://`
6. In **Domain management**, set `necleaningservices.in` as the **primary domain**

---

## ✉️ Step: Set Up Email for `info@necleaningservices.in`

Buying the domain does **not** create a mailbox. You need a separate email service:

| Option | Cost | Notes |
|--------|------|-------|
| **Zoho Mail** | Free (1 user, 5 GB) | Best free option for `.in` domains |
| **Google Workspace** | ~₹150/user/month | Most reliable, Gmail interface |
| **Hostinger Email** | ~₹70/month | Cheap, basic |
| **Forwarding only** (ImprovMX) | Free | Forwards `info@` to your Gmail — can't reply *as* it |

**Zoho setup (free):**
1. Sign up at [zoho.com/mail](https://www.zoho.com/mail/)
2. Add domain `necleaningservices.in`
3. Add the **MX record** Zoho gives you (priority 10, `mx.zoho.in`) at your registrar
4. Add Zoho's **SPF** and **DKIM** records
5. Create the mailbox `info@necleaningservices.in`

⚠️ **Important:** Netlify's form emails come *from* Netlify's servers. If you also set
up Zoho, add a **forwarding rule** or just reply directly from the Netlify notification
email — both work fine.

---

## 📁 Project Files

| File | Purpose |
|------|---------|
| `index.html` | Homepage — hero, stats, services, why us, how it works, gallery, FAQ, quote form |
| `house-cleaning.html` | House cleaning + pricing + form |
| `pest-control.html` | Pest control + pricing + form |
| `office-cleaning.html` | Office cleaning + pricing + form |
| `commercial-cleaning.html` | Commercial cleaning + pricing + form |
| `contact.html` | Contact page + general inquiry form |
| `thank-you.html` | Shown after a form is submitted |
| `404.html` | Custom "page not found" page |
| `css/style.css` | All styles (blue `#0033A0`, red `#EE1C25`, green `#34A853`) |
| `js/script.js` | Form AJAX submit, mobile menu, FAQ accordion |
| `images/` | Logo, favicons, hero and service photos |
| `netlify.toml` | Build config (`publish = "."`, no build command) + security headers + caching |
| `_redirects` | Clean URLs (`/contact` → `/contact.html`) |
| `DEPLOYMENT_GUIDE.md` | This file |

---

## ✅ Post-Launch Checklist

- [ ] Site loads at the `*.netlify.app` URL
- [ ] All 6 pages open without a 404
- [ ] Logo appears in the header on every page
- [ ] Images all load (hero, service cards, gallery)
- [ ] Test a form on one service page → lands on Thank You page
- [ ] Form submission appears in Netlify → Forms
- [ ] Email notification arrives at `info@necleaningservices.in`
- [ ] Click-to-call works: tapping `7896414474` dials on mobile
- [ ] WhatsApp button opens a chat to `+91 7896414474`
- [ ] Site looks correct on a phone
- [ ] Custom domain resolves and shows the padlock (HTTPS)
- [ ] Add the site to **Google Search Console** and submit `sitemap.xml`
- [ ] Create a **Google Business Profile** for both Bangalore and Guwahati

---

## 🆘 Common Problems

| Symptom | Cause | Fix |
|---------|-------|-----|
| "Page not found" on the Netlify URL | Files are one folder too deep | Set **Publish directory** to the folder that directly contains `index.html` |
| "How should … be built?" screen | Netlify can't detect a framework | Click **Configure manually** → leave build command empty, publish `.` |
| Page loads but no styling | `css/` folder wasn't uploaded | Re-upload, keeping the folder structure |
| Images broken | `images/` folder missing, or filename case differs | Filenames are lowercase — match exactly |
| Forms don't appear in Netlify | Forms tab is empty | Redeploy; `netlify` attribute must be on the `<form>` tag (it already is) |
| Form works but no email | Notification not configured | Add **Form submission notification** → `info@necleaningservices.in` |
| Build fails | A build command was set | Clear the build command — there is nothing to build |

---

## 💰 Cost Summary

| Item | Cost |
|------|------|
| Netlify hosting | **Free** |
| SSL certificate | **Free** |
| Domain `necleaningservices.in` | ₹400 – ₹1,000 / year |
| Email (Zoho Mail) | **Free** |
| **Total** | **≈ ₹400 – ₹1,000 per year** |

---

## 📞 Site Contact Details

- **Phone:** 7896414474
- **Email:** info@necleaningservices.in
- **Cities:** Bangalore & Guwahati
