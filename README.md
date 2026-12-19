# Modern Icon

The gallery and four packages share icon definitions, interaction logic and motion styles.

| Package | Target | Source |
| --- | --- | --- |
| modern-icon | JavaScript, Angular, Astro and other custom element consumers | [packages/web](packages/web/README.md) |
| modern-icon-react | React 18–19 and Next.js | [library](library/README.md) |
| modern-icon-vue | Vue 3 and Nuxt | [packages/vue](packages/vue/README.md) |
| modern-icon-svelte | Svelte 5 and SvelteKit | [packages/svelte](packages/svelte/README.md) |

Install only the package for your renderer. Before publication, use a local archive such as `npm install ./vendor/modern-icon-vue-0.1.0.tgz`. The Vue and Svelte adapters include the web component and its CSS. React retains its existing /web compatibility entry point.

## Development

Run `npm ci --legacy-peer-deps` and `npm run dev`. The legacy peer setting accommodates the existing ESLint plugin peer ranges. Add icons to `src/lib/icons.ts` with a unique PascalCase name and lowercase slug. Motion lives in `src/components/motion.css`.

- `npm run build:icons` regenerates all four dist directories.
- `npm run pack:icons` rebuilds and writes all four archives to the repository root.
- `npm run test:icons` installs the React archive and checks types, server rendering and SVG files.
- `npm run test:packages` installs the three other archives and verifies their types and animations in Chrome.
- `npm run test:web` checks the running gallery in Chrome. Set BASE_URL for a server other than http://localhost:3000.

## Web and AI integrations

The /ai page, /llms.txt and /llms-full.txt share one catalog and package list. The coding assistant needs access to the target project to detect the framework. The gallery performs no repository inspection or model calls.

Development startup and production builds regenerate the browser module and installable archives under public/. Run `npm run assets` to refresh downloads after editing icons during a running dev session.

## Bundle size monitoring

Use Node 24 and run `npm run size`. The check rebuilds the workspaces, minifies consumer imports with esbuild and compares gzip bytes with `bundle-sizes.json`. React includes Heart and the motion stylesheet. Vue and Svelte import Heart, which registers the bundled web component with the full catalog. JavaScript registers the full catalog directly. Framework runtimes are external. CSS and JS are compressed separately. These figures measure browser payloads and exclude npm archive metadata.

Each package may grow by up to 10% above its recorded gzip baseline, rounded up to a whole byte. Exceeding any limit exits with a failure. The Bundle size GitHub Actions workflow runs on pull requests and pushes to main. Review the table in the job summary. For an intentional change, run `npm run size:update` and review the baseline diff before committing it.

## Release with Changesets

The gallery is a private workspace root. The four published package names form a fixed group in `.changeset/config.json`. They take the highest requested version bump together. Confirm package ownership and licensing before public distribution. All four manifests initially use UNLICENSED.

1. Run `npm run changeset` and select the packages whose changelogs should describe your change. Select all four for a shared icon or animation. Choose the bump and write a user-facing summary. Commit the generated Markdown file with the change.
2. Run `npm run release:status` to preview the plan. Use `npm run release:version` when ready to consume pending changesets, update versions, changelogs and the lockfile, and rebuild downloads. Review and commit the generated changes.
3. Run `npm run lint`, `npm run test:icons`, `npm run test:packages` and `npm run size`. Preview an archive with `npm publish ./packages/vue --dry-run` or substitute another package directory from the table.
4. Only for an authorized public release, authenticate with `npm login` and run `npm run release:publish` from a clean checkout. It rebuilds and checks sizes before publishing unpublished workspace versions and creating local Git tags. npm lifecycle scripts are disabled for that publish step because parallel prepack hooks would otherwise rebuild the same files. Review tags before pushing.

The size workflow never publishes packages.
