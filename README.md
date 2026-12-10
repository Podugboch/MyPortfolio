# My Portfolio — Patrick Sean Odugboche

A responsive, dependency-free professional portfolio for an AI-native full-stack developer. The site features project case studies, category filtering, persistent theme switching, accessible navigation, and contact links.

## Run locally

```bash
git clone https://github.com/Podugboch/MyPortfolio.git
cd MyPortfolio
python3 -m http.server 8000
```

Open http://localhost:8000. No npm installation or API credentials are needed.

## Publish with GitHub Pages

Repository Settings → Pages → Build and deployment → Deploy from a branch → main → / (root) → Save. The expected URL is https://podugboch.github.io/MyPortfolio/ after Pages completes deployment. Vercel can also import the repository as a static project (framework preset Other, no build command, output directory `.`).

## Contents

- `index.html`: portfolio sections, project cards and expandable case studies
- `styles.css`: responsive layout, dark/light theme, project diagrams
- `app.js`: mobile navigation, project filters, theme preference
- `favicon.svg`: personal monogram

## Content sources and limitations

Project descriptions reference the owner's GitHub profile and project documentation: [profile](https://github.com/Podugboch/Podugboch), [Nesty](https://github.com/Podugboch/Nesty), [PaySplit](https://github.com/Podugboch/PaySplit), [Trader Queen](https://github.com/Podugboch/BOT), [Cluster 4 Roster](https://github.com/Podugboch/Cluster-4-Cleaning-Roster), and the [CV repository](https://github.com/Podugboch/CV). CampusFlow contributions are based on the owner's project history. Nesty and Piscine DevNest are the same evolving project. The project visuals are illustrative diagrams, not actual product screenshots. Project claims are not independently runtime-verified, and PaySplit is described as an assessment backend with outstanding provider limitations. The site links to the résumé repository rather than copying a CV containing personal contact information. Contact uses the publicly listed professional email; no form backend or AI chatbot is claimed. Review public contact details, project visibility and availability before deployment.
