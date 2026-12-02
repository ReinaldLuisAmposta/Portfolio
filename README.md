# Reinald Amposta: portfolio

A static portfolio site with one serverless function for the contact form. No build step.

## Files

| Path | What it is |
| --- | --- |
| `index.html` | Home page. Sections are filled in by `js/main.js`. |
| `project.html` | Project detail page. Open `project.html#sabaygala`, `#acadlearn` or `#readme`. |
| `js/data.js` | All your content. Edit this file to change text, projects, skills and certificates. |
| `css/styles.css` | Styles, with light and dark themes. |
| `api/contact.js` | Vercel serverless function behind the contact form. |
| `vercel.json` | Clean URLs, security headers and caching. |

## Change your content

Open `js/data.js`. Your GitHub and Sololearn links are in `profile`. To show a "Source code" button on a project, set that project's `links.source` to the repository URL.

- **Project screenshots:** each project has a `cover` image in `js/data.js`. Replace the file in `assets/` to change it.

## Deploy to Vercel

1. Create a GitHub repository and upload everything in this folder (keep the same structure, with `index.html` at the top).
2. Go to vercel.com, choose **Add New > Project**, and import the repository.
3. Leave the framework as **Other**. Leave the build command and output directory empty. Click **Deploy**.

Or from a terminal in this folder: `npx vercel`, then `npx vercel --prod`.

## Turn on the contact form

The form works only after you set an email service key. It uses Resend (free tier).

1. Create a Resend account and an API key.
2. In Vercel, open **Project > Settings > Environment Variables** and add `RESEND_API_KEY`.
3. Optional: `CONTACT_TO` (default `reinamposta@gmail.com`) and `CONTACT_FROM`.
4. Redeploy.

Until you do this, the form shows a message asking visitors to email you directly. Resend's test sender (`onboarding@resend.dev`) delivers only to the email address of your Resend account, so use the same address or verify your own domain.

## Credits

Brand icons: GitHub, Sololearn and Gmail from [Simple Icons](https://simpleicons.org) (CC0). LinkedIn from [Font Awesome Free](https://fontawesome.com) (CC BY 4.0).
