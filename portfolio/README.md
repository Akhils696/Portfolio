# Akhil Senthil — portfolio

[Live site](https://akhil-696-portfolio.vercel.app/) · [Repository setup](../README.md)

This Next.js App Router project produces a static export. From this directory, run `npm ci`, then `npm run dev`. Before pushing, run `npm audit`, `npm run lint` and `npm run build`. Serve `out/` with a static web server for a production preview.

## Editing the site

- [Project case studies](src/data/projects.ts) include a filter group, technical approach, outcome and stack. Only add a repository slug for a verified public project.
- [Contact and profile links](src/data/portfolio-data.ts) feed the hero and footer. The form prepares a draft in the visitor's email client.
- [About and experience](src/sections/about-section.tsx) includes the publication and academic record. Keep it consistent with the [PDF](public/akhil-senthil-resume.pdf).
- [Global styles](src/app/globals.css) define the palette, layouts and reduced-motion rules. The hero uses a compressed mountain print and SVG birds. The project illustrations and terrain are inline SVG.

## Release checks

Verify the Vercel status for the pushed commit and check the live site. Test navigation, project filters, keyboard dismissal of dialogs, the PDF and the email draft on narrow and wide screens. Include a reduced-motion pass.
