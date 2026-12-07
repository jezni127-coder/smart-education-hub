SMART EDUCATION HUB — Website Starter

DESIGN
- Navy + royal blue + cyan + emerald + white + small gold accents.
- Responsive layout inspired by the reference site's sectioning and resource-library approach.
- Brand name, Sri Lanka identity and WhatsApp Channel link are configured.
- Logo expects smart-education-hub-logo.png in the repository root (same location as index.html).

FILES
- index.html — homepage and resource library
- admin.html — local JSON helper (NOT a secure online admin dashboard)
- assets/style.css — theme and responsive design
- assets/app.js — subjects, search, filters and sample resource records

ADD GOOGLE DRIVE PDF LINKS
1. Upload a PDF to your Google Drive.
2. Share it with the intended audience as Viewer. Use public link access only for material you are allowed to distribute.
3. Copy the Drive file URL.
4. Open assets/app.js in GitHub and find the resources array.
5. Replace each sample item's title and url. Example:
   {title:"Biology Unit 01 Notes",type:"Notes",language:"Tamil",
    url:"https://drive.google.com/file/d/FILE_ID/view",subject:"Biology"}
6. Commit changes. Vercel should redeploy automatically.
7. Test the PDF link in a private browser window.

DEPLOY
Upload/replace these files in the root of your existing GitHub repository:
- index.html
- admin.html
- assets/style.css
- assets/app.js
Keep smart-education-hub-logo.png in the repository root.
Do not upload the ZIP itself; extract it first.

IMPORTANT LIMITATIONS
- Language buttons currently switch the page language metadata and selected state; full translation of every page label is not yet implemented.
- admin.html is a local JSON helper, not a secure hosted admin panel.
- This is a static website. No user accounts, server database, or protected admin authentication are included.
