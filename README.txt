
AR Menu — Super Simple Starter (FREE)

What this does:
- Lets a phone open the camera and show a floating menu when it sees a printed 'HIRO' marker.
- You only edit 1 file: public/menu.json (change names and prices).

How to use (beginner-friendly):
1) Download this zip.
2) Unzip it. Open the folder called 'ar-menu-starter'.
3) Open public/menu.json in Notepad. Change cafe name and prices. Save.
4) Put the folder online (free):
   Option A: Vercel (free) — vercel.com (create account, 'Add New Project', import, no build command).
   Option B: GitHub Pages (free) — create repo, upload files, Settings → Pages → deploy from main branch.
5) Make a QR code that points to your site URL.
6) Print a 'HIRO marker' (search: hiro ar marker, print around 6–8 cm). Put it on the table.
7) On your phone: scan the QR → allow camera → point at the HIRO marker → see the menu floating.

Notes:
- Needs HTTPS (Vercel/GitHub Pages give this automatically).
- If the camera is blocked inside Google Lens/Instagram, tap 'Open in browser' to pop out to Chrome/Safari.
- Edit colors later in style.css if you want.

Files you might edit:
- public/menu.json   -> your items and prices
- style.css          -> colors and fonts
- script.js          -> advanced behavior (optional)
