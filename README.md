# Abdullah Al Rakin — Personal Portfolio

A minimalist, responsive, one-page personal portfolio made with plain HTML, CSS and JavaScript. No framework or paid hosting required.

## Preview locally
Open `index.html` in a browser. The page uses Google Fonts when an internet connection is available; system fallbacks are included.

## Update your content
Most content is controlled from **`data.js`**:
- `bioLead`, `bioText`, `facts`: biography and personal details
- `achievements`: awards and milestones
- `certificates`: certificate title, issuer, date and file
- `projects`: project descriptions, status and tags
- `skills`: grouped skills and interests
- `cvFile`: path to your CV PDF
- `email`, `socials`: contact and social profile links

### Add a certificate
1. Put the PDF or image inside `assets/`, for example `assets/first-aid-certificate.pdf`.
2. Add an item to the `certificates` array in `data.js`:
   `{title:"First Aid Training", issuer:"Organization", date:"2026", file:"assets/first-aid-certificate.pdf"}`

### Add your CV
Put your PDF in `assets/`, then set:
`cvFile: "assets/Abdullah-Al-Rakin-CV.pdf"`

### Add a project
Add another object to the `projects` array in `data.js`:
`{number:"05", title:"Project name", status:"Completed", description:"What it does and what you contributed.", tags:["HTML","JavaScript"]}`

### Add social links
Replace the empty `url` values in `socials` with your public profile URLs. Leave a URL empty to hide that social link.

## Publish free with GitHub Pages
1. Create or sign in to a GitHub account at https://github.com/.
2. Create a **public** repository named exactly `YOUR-USERNAME.github.io` (replace with your GitHub username).
3. Extract this ZIP and upload the contents of this folder to the repository's root. Make sure `index.html`, `style.css`, `data.js` and `script.js` are at the root, not inside another nested folder.
4. In the repository, open **Settings → Pages**.
5. Under **Build and deployment**, select **Deploy from a branch**, choose **main** and **/(root)**, then save.
6. Wait for GitHub Pages to publish. Your site address will be `https://YOUR-USERNAME.github.io/`.

GitHub's Pages settings and publishing flow can change. See https://docs.github.com/pages for current instructions.

## Before sharing publicly
- Add a profile photo if you want one (the hero currently uses an initials-based visual).
- Add only certificates and documents you are comfortable making public.
- Consider using a public contact email rather than a private one.
- Review all achievements and project statuses for accuracy before publishing.
