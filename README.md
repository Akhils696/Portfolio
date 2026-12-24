# Akhil Senthil's portfolio

The [Next.js app](portfolio/) is the site built for Vercel. The repository also contains an older React client and Express API. Running `npm run dev` at the repository root starts that older app.

## Run the portfolio

From the repository root, use Node.js 22.12 or later and npm.

```sh
npm --prefix portfolio ci
npm --prefix portfolio run dev
```

Open [localhost:3000](http://localhost:3000). The portfolio reads its content from [portfolio-data.ts](portfolio/src/data/portfolio-data.ts) and [projects.ts](portfolio/src/data/projects.ts) and serves the [résumé PDF](portfolio/public/akhil-senthil-resume.pdf) directly. It does not require the Express server. The contact form opens a draft in the visitor's chosen email app.

## Check the production build

Stop the development server before building. Run these commands from the repository root.

```sh
npm --prefix portfolio run lint
npm run build
```

The build bundles local fonts and exports static files to `portfolio/out/`. To preview the export, serve that directory with a static HTTP server. For example, with Python 3 installed, run `python -m http.server 8080 --bind 127.0.0.1 --directory portfolio/out` and open [localhost:8080](http://localhost:8080).

The [root Vercel configuration](vercel.json) installs and builds inside `portfolio/`. The [app configuration](portfolio/vercel.json) uses paths relative to that folder when it is the Vercel project root.

## Legacy resume app

For the older app only, see the [setup guide](SETUP_INSTRUCTIONS.md) and [diagnostics](CHECK_SETUP.md). Its data lives in [server/resumeData.js](server/resumeData.js). Both frontends default to port 3000, so stop one before starting the other.
