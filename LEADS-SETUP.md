# Website ki quote requests Google Sheet mein

Ye aik dafa ka kaam hai, taqreeban 10 minute. Jis Gmail account par ye karein ge, sheet aur email alerts usi par aayen ge. Business wala Gmail use karein.

## 1. Sheet banayen
1. [sheets.new](https://sheets.new) kholein.
2. Naam rakhein: `Zain & Co Leads`.

## 2. Script lagayen
1. Menu mein **Extensions → Apps Script** kholein.
2. Wahan jo code likha hai sab delete karein.
3. Is project ki file `scripts/google-sheet-leads.gs` ka poora code copy kar ke paste karein.
4. **Save** (Ctrl+S) dabayen.

## 3. Deploy karein
1. Upar **Deploy → New deployment**.
2. Gear icon se **Web app** chunein.
3. **Execute as:** `Me`
4. **Who has access:** `Anyone`
5. **Deploy** dabayen aur Google se ijazat (Authorize) de dein. "Google hasn't verified this app" aaye to **Advanced → Go to project** dabayen. Ye aap ka apna script hai.
6. **Web app URL** copy kar lein. Wo `/exec` par khatam hota hai.

Check: URL browser mein kholein. Likha aana chahiye: `Zain & Co leads endpoint is running.`

## 4. URL website ko dein

**Apne computer par:** project folder mein `.env.local` naam ki file banayen:

```
LEAD_WEBHOOK_URL=https://script.google.com/macros/s/XXXXXXXX/exec
```

Phir `npm run dev` band kar ke dobara chalayen.

**Vercel par:** Project → **Settings → Environment Variables** → Name `LEAD_WEBHOOK_URL`, Value mein URL → Save → **Redeploy**.

## 5. Test
Website se aik quote request bhejein. Sheet mein `Leads` tab par nayi line aur Gmail par email aani chahiye.

## Zaroori baatein
- Ye URL kisi ko na dein aur GitHub par commit na karein. Jis ke paas URL ho wo sheet mein lines daal sakta hai. `.env.local` pehle hi git se bahar hai.
- Sheet mein customers ke phone number hon ge, is liye usay public share na karein.
- Script badlein to **Deploy → Manage deployments → Edit → Version: New version** karein, warna purana code hi chalta rahe ga.
