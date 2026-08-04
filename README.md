# Abhijit Paul — Research Portfolio

Personal research portfolio and weekly blog, covering agentic AI for software engineering,
enterprise AI governance, digital commerce transformation, and related pillars (see
[data/pillarsData.ts](data/pillarsData.ts)).

Built on [tailwind-nextjs-starter-blog](https://github.com/timlrx/tailwind-nextjs-starter-blog)
(Next.js + Tailwind CSS + Contentlayer/MDX).

## Development

```bash
corepack enable
yarn
yarn dev
```

Open [http://localhost:3000](http://localhost:3000).

## Adding a weekly article

1. Create a new file in `data/blog/`, e.g. `data/blog/my-new-article.mdx`.
2. Add frontmatter:
   ```yaml
   ---
   title: 'Article Title'
   date: '2026-08-09'
   tags: ['agentic-ai-for-software-engineering'] # match slugs in data/pillarsData.ts
   draft: false
   summary: 'One or two sentence summary shown on listing pages.'
   authors: ['default']
   ---
   ```
3. Write the article body in Markdown/MDX below the frontmatter.
4. Run `yarn dev` to preview, then commit and push — GitHub Actions builds and deploys automatically.

Tags should match the `tag` slugs defined in `data/pillarsData.ts` so articles show up under the
right pillar on the [Research](https://abhijitpaul-collab.github.io/portfolioWebsite/research)
page.

## Key content files

| File                        | Purpose                                    |
| --------------------------- | ------------------------------------------- |
| `data/siteMetadata.js`      | Site title, description, social links, email |
| `data/authors/default.mdx`  | About page bio                              |
| `data/pillarsData.ts`       | The 10 research pillars                     |
| `data/experienceData.ts`    | Career history shown on the Experience page  |
| `data/blog/*.mdx`           | Blog articles                               |

## Deployment

Deploys to GitHub Pages automatically on push to `main` via
`.github/workflows/pages.yml`. Enable it once in the repo: **Settings → Pages → Source: GitHub
Actions**.

When a custom domain is chosen, add it under **Settings → Pages → Custom domain** (this creates a
`CNAME` file) and update `siteUrl` in `data/siteMetadata.js`.

## License

Code scaffolding is MIT-licensed, from the original
[tailwind-nextjs-starter-blog](https://github.com/timlrx/tailwind-nextjs-starter-blog) template —
see [LICENSE](LICENSE). Written content is © Abhijit Paul.
