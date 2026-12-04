# Kross Innovation Technology — Website

Next.js (App Router) · React · TypeScript · Tailwind CSS v4 · Framer Motion · Lucide · Resend · Vercel

---

## 1. Run it on your Mac

You need **Node.js 20.9 or newer**. Check with `node -v`. If it's missing or older, install the LTS version from https://nodejs.org.

```bash
cd ~/Desktop/kross-website      # wherever you unzipped it
npm install                     # first time only — downloads dependencies
npm run dev                     # starts the site
```

Open **http://localhost:3000**. Edits to files refresh the page automatically. Stop the server with `Ctrl + C`.

While `npm run dev` is running you'll see **dashed amber "To add" markers** wherever real information is still missing (email, WhatsApp, booking link, case-study details). They never appear on the live site.

To test the production version locally:

```bash
npm run build && npm start
```

## 2. Where things live

| What you want to change | File |
|---|---|
| Email, phone, WhatsApp, booking link, social links | `src/content/site.ts` |
| Service descriptions, offerings, approach | `src/content/services.ts` |
| Portfolio projects and case studies | `src/content/projects.ts` |
| "Why Kross", process stages, disciplines | `src/content/company.ts` |
| Articles (Insights) | `src/content/insights.ts` |
| Enquiry form options (budgets, services) | `src/lib/enquiry.ts` |
| Colours, fonts, type sizes | `src/app/globals.css` (top of file) |
| Logo files | `public/brand/` |
| Portfolio images | `public/work/` |

Pages are in `src/app/` (one folder per URL). Reusable pieces are in `src/components/`.

### Adding a case study

Open `src/content/projects.ts`, find the project, and fill in any of: `summary`, `background`, `challenge`, `strategy`, `solution`, `technologies`, `deliverables`, `results`, `year`. Empty fields don't render. Set `status` to `"client"` or `"concept"` — this controls the public label.

For website screenshots: save them in `public/work/` and add a `cover` (and optional `gallery`) entry with the image size in pixels.

## 3. How enquiries reach you

Every booking button, the floating "Chat with us" button and the enquiry form go to **WhatsApp (+234 701 057 2729)**. The form validates the details, then opens WhatsApp with the enquiry already written — the visitor just taps Send. To change the number, edit `whatsapp` and `phone` in `src/content/site.ts`.

## 3b. Optional: email copy of each enquiry

If you also want an email copy of each form enquiry, set up **Resend**. Without it, WhatsApp still works; the email copy is simply skipped.

1. Create a free account at https://resend.com
2. **Domains → Add domain**, add the DNS records it gives you at your domain registrar, wait for "Verified"
3. **API Keys → Create API key**
4. Copy `.env.example` to `.env.local` and fill in `RESEND_API_KEY`, `ENQUIRY_TO_EMAIL`, `ENQUIRY_FROM_EMAIL`
5. Restart `npm run dev`

## 4. Deploy to Vercel

1. Push the folder to a GitHub repository
2. At https://vercel.com → **Add New → Project**, import the repository (framework is detected automatically)
3. In **Settings → Environment Variables** add everything from `.env.example`
4. Deploy, then add your domain under **Settings → Domains**

After launch: submit `https://your-domain/sitemap.xml` in Google Search Console.
