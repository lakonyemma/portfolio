# Lakony Emmanuel — Software Engineer

An interactive portfolio built with **plain HTML, CSS, and JavaScript**. No frameworks, build tools, database, or backend required.

## Files

- `index.html` — accessible HTML and site content
- `styles.css` — layout, animation, adaptive dark/light themes, futuristic engineering accents, and responsive styling
- `script.js` — navigation, project details, keyboard shortcuts, project search and filters, themes, and inquiry form

## Run locally

Open `index.html` in Chrome, Edge, or Brave. You can also use VS Code with the Live Server extension.

## Publish using GitHub Pages

Go to **Settings → Pages** in this repository. Under **Build and deployment**, select **Deploy from a branch** and choose **main** and **/(root)**; then save.

Once enabled and deployed, this project should be accessible at:

https://lakonyemma.github.io/portfolio/

*The URL is not confirmed live until GitHub Pages is enabled and the deployment completes.*

## Contact inquiries

The form currently **copies the inquiry text** and does not send email. To have it open an email draft, set `CONTACT_EMAIL` at the top of `script.js` to the contact address you choose to make public.

## Photo

The About section includes a portrait placeholder. Replace it with a user-supplied professional portrait before public launch.

## Featured work

The project directory groups all 33 repositories accessible in the GitHub account into 19 project cards. Private repositories appear as private source entries without public links. Project statuses distinguish development, coursework, learning, and published work. Preview illustrations are stylized artwork, not product screenshots.

## Notes

This is a static frontend. No form contents are submitted to a service, and publishing the site does not require any payment.

## Google Search visibility

The portfolio includes descriptive metadata, a canonical URL, `Person` JSON-LD and a sitemap at `https://lakonyemma.github.io/portfolio/sitemap.xml`.

To help Google discover the site:

1. Open [Google Search Console](https://search.google.com/search-console/).
2. Add a **URL prefix** property for `https://lakonyemma.github.io/portfolio/`.
3. Complete ownership verification using a supported method. If selecting an **HTML tag**, add the provided exact `google-site-verification` tag to the `<head>` of `index.html`, publish the change, then click Verify.
4. In Search Console, submit `sitemap.xml` under **Sitemaps**.
5. Use **URL Inspection** to request indexing for `https://lakonyemma.github.io/portfolio/`.
6. Be patient: indexing can take days or weeks and isn't guaranteed.

Only publish professional details you're comfortable sharing publicly. Do not include personal contact details, private addresses, school schedules, or private accounts in public SEO metadata.
