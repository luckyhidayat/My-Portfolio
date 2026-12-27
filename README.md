# Personal Portfolio Website

A responsive, minimalist portfolio website built with plain HTML, CSS and JavaScript. No framework, build step, or paid hosting is required.

## 1. Personalize your details

Open `config.js` and replace:

- `YOUR NAME` with your professional name.
- `https://www.linkedin.com/` with your exact LinkedIn profile URL.
- Add your email address if you want it included later.

## 2. Preview on your computer

The easiest way is to open `index.html` in a browser. For a local server, open a terminal in this folder and run:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## 3. Publish free with GitHub Pages

1. Create or sign in to a GitHub account at https://github.com.
2. Create a new **public** repository, for example `my-portfolio`.
3. Upload all files and the `assets` folder from this project. Keep the folder structure unchanged.
4. In the repository, open **Settings → Pages**.
5. Under **Build and deployment**, choose **Deploy from a branch**.
6. Select branch `main` and folder `/ (root)`, then save.
7. Wait for GitHub Pages to publish. Your website address will appear in the Pages settings, usually `https://YOUR-USERNAME.github.io/my-portfolio/`.

## 4. Update projects

Project cards and their descriptions are in `script.js`. Images are in `assets/`. Keep image paths relative (for example `assets/page-05.jpg`).

## Included work

The gallery uses images rendered from the 15-page portfolio PDF supplied by the owner. Project descriptions are based on the information visible in that PDF. View counts on the video-content project are identified as portfolio-reported figures and are not independently verified.

## Notes

- The site is static and does not collect visitor data.
- The LinkedIn button must be updated in `config.js` before publishing.
- The site uses Google Fonts; if a visitor is offline, it falls back to system fonts.
- This is a starter portfolio. Add exact company names, employment dates, and a professional email only after confirming the details.
