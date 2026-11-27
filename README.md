# Gopi Kosuri — QA Portfolio Website

A static site with no build step. React 18 and htm are bundled in `vendor/`, so it runs from any static host.

## Files

| File | What it is |
|---|---|
| `index.html` | Page shell, SEO tags, all styles |
| `content.js` | **All text, metrics, projects, skills, jobs and contact details. Edit this file to update the site.** |
| `app.js` | React components (layout and interactions) |
| `vendor/` | React, ReactDOM and htm |

## Add your resume (required before sharing)

1. Create a folder named `resume` next to `index.html`.
2. Put your latest resume in it as `Gopi_Kosuri_Resume.pdf`.
3. In `content.js`, set:
   `resumeUrl: "resume/Gopi_Kosuri_Resume.pdf"`

Until you do this, every resume button says **Request resume** and opens an email to you. It never pretends to download a file that isn't there.

## Deploy on GitHub Pages (free, gives you a permanent link)

1. Sign in to GitHub and create a new public repository named `gopivaraprasad2000.github.io` (use your exact GitHub username).
2. Select **Add file > Upload files** and upload everything in this folder, keeping the `vendor` and `resume` folders.
3. Select **Commit changes**.
4. Open **Settings > Pages**. Under Source, choose **Deploy from a branch**, branch `main`, folder `/ (root)`, then **Save**.
5. Wait 1 to 2 minutes, then open `https://gopivaraprasad2000.github.io`.
6. In `index.html`, replace the canonical comment with:
   `<link rel="canonical" href="https://gopivaraprasad2000.github.io/">`

## Deploy on Netlify (drag and drop)

1. Go to app.netlify.com/drop.
2. Drag this whole folder onto the page.
3. Netlify gives you a link right away. You can rename the site under **Site configuration**.

## Updating content

Open `content.js` in any text editor.

- **New metric:** edit the `metrics` list (keep 4 for the main row).
- **New case study:** copy one object in `caseStudies`, give it a new `id`, and fill every field.
- **New job:** add an object at the top of `experience`.
- **New skill:** add it to the right group in `skills`. Keep independent practice separate from professional experience.
- **New certification:** add it to `education.certifications` only after you have earned it.
- **GitHub:** set `github` to your real profile URL to show the icon.

Save, then upload the changed `content.js` to your host.
