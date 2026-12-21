# Community Dot

A static Vite app for WorldatWork. Pattern generation, favorites and downloads run in the browser. No API keys, environment variables or database are required. Favorites stay in the browser that saved them and are separate for each domain.

## Local development

Use Node.js 24 with npm. From the folder containing package.json, run

```sh
npm ci
npm run dev
```

Open the local URL Vite prints. To check and preview a production build, run

```sh
npm test
npm run build
npm run preview
```

## GitHub and Vercel

1. Unzip the project and open the community-dot folder. Create an empty repository on GitHub. Keep it private if the brand work is confidential.
2. Add the contents of community-dot to the repository. The repository root should contain package.json and index.html. With GitHub Desktop, create a repository from the existing folder, commit the files, then publish it. With Git, use the commands below and substitute your repository URL.
3. In Vercel, import the GitHub repository as a new project. Select Vite, leave the root at the repository root, and use the settings below. If you committed the enclosing folder, set the project root to community-dot instead.
4. Review the deployment's access settings before sharing the URL. Check the pattern bank and export a transparent SVG after deployment.

```sh
git init -b main
git add .
git commit -m "Add Community Dot"
git remote add origin https://github.com/YOUR-ACCOUNT/YOUR-REPO.git
git push -u origin main
```

| Setting | Value |
| --- | --- |
| Framework | Vite |
| Node.js | 24.x |
| Install command | npm ci |
| Build command | npm run build |
| Output directory | dist |

## Source guide

- index.html holds the controls and dialogs.
- src/style.css defines the layout and responsive styles.
- src/main.js handles the canvas, controls, favorites and downloads.
- src/patterns.js contains the palettes, geometry, presets and SVG renderer.
- src/archive.js creates ZIP downloads.
- test/patterns.test.js checks the presets and export logic.

Commit package-lock.json alongside package.json. Generated builds and installed packages are ignored by Git.

## Total Rewards palettes

Edit the brand colors in src/colors.js. The first row contains combos 1–4. The second row contains the seven accent backgrounds with frost squares. Select combo 3 or 4 and use Remix colors to change only the distribution. The selected mix is retained in favorites and exports. Single-color presets support custom square colors and Swap.

## Community Dot

The app opens on Dialogue with circles. Switch between Dots and Squares to keep the same positions and colors across the canvas, thumbnails and downloads. Saved favorites remember their own shape. Older favorites retain their original colors and squares.

There are six variations of each of 18 families. The six newest families live in src/community.js. The header and favicon use public/waw-header-logo.svg.
