iOS Trade Signal PWA

How to use on iPhone:
1. Upload these files to any simple web hosting.
   Free options: GitHub Pages, Netlify, Vercel, Cloudflare Pages.
2. Open the website link in Safari on your iPhone.
3. Tap Share.
4. Tap Add to Home Screen.
5. Open it like a normal app.

Important:
- This is a PWA, not an App Store IPA.
- It shows demo signals until you connect an API URL.
- Your Python bot can later be upgraded to provide /signals JSON.

Expected API JSON format:
[
  {
    "pair": "EUR/USD",
    "signal": "BUY",
    "price": "1.08321",
    "reason": "EMA 9 crossed above EMA 21, RSI=55",
    "time": "2026-05-11 20:30"
  }
]
