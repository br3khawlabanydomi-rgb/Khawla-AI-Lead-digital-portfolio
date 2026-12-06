# Khawla Banydomi — Beyond Teaching

A buildless, responsive professional portfolio for GitHub Pages. The entire site runs using HTML5, CSS3 and JavaScript in the browser; no login, API key, CDN, backend, or installation is needed.

## Quick start

1. Extract the ZIP.
2. Open **index.html** in Chrome, Edge, Firefox or Safari to preview the site.
3. Keep the **assets/** directory alongside **index.html**.

## Publish with GitHub Pages

1. Create or open the GitHub repository where you want to publish the portfolio.
2. Select **Add file → Upload files**. Upload the *contents* of the extracted ZIP into the repository root (not the ZIP itself and not a parent folder).
3. Confirm that **index.html** and **assets/** are visible at the root of the repository, then commit changes to the **main** branch.
4. Open **Settings → Pages**. Under Build and deployment, choose **Deploy from a branch**, branch **main**, folder **/(root)**, and select **Save**.
5. Open **Actions** to check the Pages deployment. Once the build finishes successfully, visit the URL displayed in **Settings → Pages**.

For the existing repository named **Khawla-Portfolio-AI-Lead**, the expected project URL is:

https://br3khawlabanydomi-rgb.github.io/Khawla-Portfolio-AI-Lead/

The URL above is expected after successful deployment; it is not a claim that this ZIP has already been deployed.

If you see a 404, confirm that GitHub Pages is enabled, the deployment is green, and the root contains **index.html** (case-sensitive). For GitHub Free, a public repository supports GitHub Pages; keep confidential school or student material out of public repositories.

## Structure

- **index.html** — HTML structure, SEO metadata and navigation
- **assets/style.css** — responsive UI, six themes and reduced-motion styles
- **assets/app.js** — content rendering, filtering, animated counters, gallery, timeline, skills tabs, local portfolio guide, persistence
- **assets/data.js** — structured information extracted from the supplied DOCX
- **assets/images/** — optimized ICS logo and original illustrative vectors
- **assets/downloads/** — CV summary PDF and original supplied portfolio DOCX

## Editing content

The source data is defined in **assets/data.js**. The page is organized by portfolio section and original table. Keep information consistent with the official document. Update the HTML hero and stats only when corresponding portfolio evidence supports them.

The logo is the authentic logo embedded in the source document. The gallery vectors are original illustrations, not photos, award scans or platform screenshots. The source includes no certificate images. Bootcamp opportunities are marked as attendance not confirmed; CPD dates and estimated hours are retained with their qualification. Employment dates and competition scope are presented as supplied.

The AI portfolio guide is a local, rule-based information assistant. It does not connect to a language model, external service or website visitor's personal data. Theme and motion preferences alone are stored locally in the browser when storage is available.

No endorsement or official award documentation is implied by this portfolio. Review all content and confirm permission to share the supplied source document publicly before deployment. Add only school-approved contact details, authentic photographs and certificates with appropriate consent.
