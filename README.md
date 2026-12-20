# Modern Icon

The gallery and four packages share icon definitions, interaction logic and motion styles.

Install the package for your framework.

| Install | Target | Source |
| --- | --- | --- |
| `npm install modern-icon` | JavaScript, Angular, Astro and other custom element consumers | [packages/web](packages/web/README.md) |
| `npm install modern-icon-react` | React 18–19 and Next.js | [library](library/README.md) |
| `npm install modern-icon-vue` | Vue 3 and Nuxt | [packages/vue](packages/vue/README.md) |
| `npm install modern-icon-svelte` | Svelte 5 and SvelteKit | [packages/svelte](packages/svelte/README.md) |

For offline or local installs, save the matching archive from [Documentation](https://modern-icon.vercel.app/documentation#install) in `vendor/` and run `npm install ./vendor/<filename>` with its actual filename.

## Motion and selection in 0.2.1

`state` controls motion. Your app controls selection. On outline icons, `active=true` keeps the icon filled and `active=false` keeps it outlined throughout hover, press, click and idle. The filled variant stays filled either way.

Bind `active` to the same value as `aria-pressed` on a toggle or to the current route for navigation. A click plays the animation. Only your app changes the selection. In React, omitting `active` allows a brief fill on click.

## Mobile platforms

The mobile renderers share the icon catalog and support tap motion and app-controlled selection. These are alpha integrations.

| Platform | Installation | Distribution |
| --- | --- | --- |
| React Native / Expo | `npm install modern-icon-native@alpha` | [npm](https://www.npmjs.com/package/modern-icon-native) |
| SwiftUI | Add `https://github.com/soshubh/Modern-Icon.git` in Xcode with exact version `0.3.0-alpha.0`; link `ModernIcon` | [SwiftUI guide](https://modern-icon.vercel.app/swiftui) |
| Android Jetpack Compose | Add `native/compose` as a local Gradle module | [Local setup](native/README.md#android-jetpack-compose); Maven Central release pending |
| Flutter | `flutter pub add modern_icon:0.3.0-alpha.0` | [pub.dev](https://pub.dev/packages/modern_icon) |

For Expo, first run `npx expo install react-native-svg`. Bare React Native apps need a compatible `react-native-svg` 15.x. See [mobile setup and examples](native/README.md) and the [website documentation](https://modern-icon.vercel.app/documentation#mobile).

## Development

Run `npm ci --legacy-peer-deps` and `npm run dev`. The legacy peer setting accommodates the existing ESLint plugin peer ranges. Add icons to `src/lib/icons.ts` with a unique PascalCase name and lowercase slug. Motion lives in `src/components/motion.css`.

- `npm run build:icons` regenerates all four dist directories.
- `npm run pack:icons` rebuilds and writes all four archives to the repository root.
- `npm run test:icons` installs the React archive and checks types, server rendering and SVG files.
- `npm run test:packages` installs the three other archives and verifies their types and animations in Chrome.
- `npm run test:web` checks the running gallery in Chrome. Set BASE_URL for a server other than http://localhost:3000.

## Web and AI integrations

The /ai.txt endpoint provides the full project reference, including architecture, platform examples, development and verification guidance, and the shared icon catalog. The coding assistant needs access to the target project to detect the framework. The gallery performs no repository inspection or model calls.

Development startup and production builds regenerate the browser module and installable archives under public/. Run `npm run assets` to refresh downloads after editing icons during a running dev session.

## Bundle size monitoring

Use Node 24 and run `npm run size`. The check rebuilds the workspaces, minifies consumer imports with esbuild and compares gzip bytes with `bundle-sizes.json`. Each framework example imports Heart with its motion styles. JavaScript measures both Heart alone and the full catalog. Framework runtimes are external. CSS and JS are compressed separately. These figures measure browser payloads and exclude npm archive metadata.

Each package may grow by up to 10% above its recorded gzip baseline, rounded up to a whole byte. Exceeding any limit exits with a failure. The Bundle size GitHub Actions workflow runs on pull requests and pushes to main. Review the table in the job summary. For an intentional change, run `npm run size:update` and review the baseline diff before committing it.

## Release with Changesets

The gallery is a private workspace root. The four packages form a fixed group in `.changeset/config.json`. They take the highest requested version bump together.

1. Run `npm run changeset` and select the packages whose changelogs should describe your change. Select all four for a shared icon or animation. Choose the bump and write a user-facing summary. Commit the generated Markdown file with the change.
2. Run `npm run release:status` to preview the plan. Use `npm run release:version` when ready to consume pending changesets, update versions, changelogs and the lockfile, and rebuild downloads. Review and commit the generated changes.
3. All four packages use MIT. Review the included third-party marks notice and confirm package ownership before public distribution. Run `npm run lint`, `npm run test:icons`, `npm run test:packages` and `npm run size`. Preview an archive with `npm publish ./packages/vue --dry-run` or substitute another package directory from the table.
4. Only for an authorized public release, authenticate with `npm login` and run `npm run release:publish` from a clean checkout. It rebuilds and checks sizes before publishing unpublished workspace versions and creating local Git tags. npm lifecycle scripts are disabled for that publish step because parallel prepack hooks would otherwise rebuild the same files. Review tags before pushing.

The size workflow never publishes packages.

## Bundle measurements for 0.2.1

The React Heart component with motion styles totals **6.7 KB gzip**, excluding React. The full JavaScript web component with all 133 icons and animations totals **34.9 KB gzip**.

These measurements use decimal KB and exclude framework runtimes. JavaScript and CSS are compressed separately and their gzip sizes are added together.

| Import pattern | Minified | Gzip |
| --- | ---: | ---: |
| JavaScript full catalog (`import "modern-icon"`) | 106.2 KB | 34.9 KB |
| JavaScript Heart only (`import "modern-icon/icons/heart"`) | 35.9 KB | 7.8 KB |
| React Heart + styles | 28.6 KB | 6.7 KB |
| Vue Heart | 36.1 KB | 7.9 KB |
| Svelte Heart | 36.4 KB | 8.1 KB |

The JavaScript package supports per-icon imports. Vue and Svelte include the shared renderer once and only the imported icon definitions. Run `npm run size` to check for regressions. A passing result means gzip size is within 10% growth of the committed baseline.

## License and third-party marks

The code and original icon artwork are available under the [MIT License](LICENSE). Brand icons are included for identification; their marks remain the property of their respective owners. See [THIRD-PARTY-MARKS.md](THIRD-PARTY-MARKS.md).
