# ASCII pond portfolio

A personal portfolio where each project is an ASCII koi swimming in a pond. It is plain HTML, CSS and JavaScript, with no build step, so GitHub Pages can serve it as is.

## Add your content

Edit [`js/content.js`](js/content.js). It holds your name, about text, contact links and projects. Each entry in `PROJECTS` adds one fish and one subpage, and its `start` and `end` dates appear on the card when you hover over its fish. Projects are sorted newest first automatically. Put images in `assets/`.

## Run it locally

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000.

To check performance, open http://localhost:8000/?fps. It shows the frame rate, the work per frame, the slowest recent frame and the current quality level.

## Publish on GitHub Pages

1. Create a GitHub repository. Naming it `your-username.github.io` puts the site at `https://your-username.github.io`. Any other name puts it at `https://your-username.github.io/repo-name/`.
2. Push this folder to the repository's `main` branch.
3. In the repository, go to **Settings > Pages**, set the source to **Deploy from a branch**, and pick `main` and `/ (root)`.

## Files

| File | Purpose |
| --- | --- |
| `js/content.js` | Your content. The only file you need to edit. |
| `js/pond.js` | The landing page: water, lily pads, ripples, fish movement, viewing angle, links and scroll. |
| `js/koi.js` | Draws the koi in characters. Coats and colours are at the top. |
| `js/project.js` | Renders `project.html?p=slug` from the project data. |
| `js/ascii.js` | Project dates and the ASCII box component. |
| `css/style.css` | All styling. Colours are variables at the top. |
