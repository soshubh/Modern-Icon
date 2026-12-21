import { mobileGuides, swiftPackage, swiftVersion } from "./mobile-guides";

const projectOverview = `## Project architecture

Modern Icon is an animated icon library and a Next.js documentation and preview site. The same icon definitions drive web components, SVG exports and native renderers.

- src/lib/icons.ts contains the icon catalog, names, keywords, geometry and motion definitions. src/lib/icon-model.ts defines the shared types.
- src/components/ contains the gallery, interaction controls and motion.css. src/lib/interaction.ts contains interaction logic.
- src/app/ contains the Next.js pages, layouts and text endpoints. src/lib/guide.ts supplies the shared documentation and integration reference.
- library/ is the React package. packages/vue/, packages/svelte/ and packages/web/ contain the other web packages.
- scripts/build-icons.mjs generates web exports, SVGs and the browser component. scripts/build-adapters.mjs builds framework adapters.
- scripts/build-native.mjs samples web motion in Chrome and generates native icon data. native/ contains React Native, Swift, Compose and Flutter implementations.
- scripts/assets.mjs prepares downloadable assets. Generated outputs should be refreshed through the relevant build scripts.

## Working on this repository

Use Node 24 and install dependencies with npm ci --legacy-peer-deps. Run npm run dev for the site. Read the installed Next.js guides before changing Next.js code. Run npm run assets to refresh the generated reference in AGENTS.md.

To add an icon, define a unique PascalCase name and lowercase slug in src/lib/icons.ts. Follow neighboring geometry, tags, fill and motion conventions. Update generated outputs with npm run assets. Use npm run build:native when changing native renderer data. Native regeneration requires Chrome and the project dependencies.

Run npm run lint, npm run test:icons and npm run test:packages for web changes. With the site running, npm run test:web checks the gallery in Chrome. Run npm run size to check bundle budgets. Review intentional size changes before running npm run size:update.

For native changes, run the platform tests described below. The release.yml workflow checks affected platforms. Use npm run changeset for affected web packages and .native-releases JSON notes for native alpha changes. Merging the version PR publishes changed web versions after checks. Native packages require separate tags or signing.

## Web interaction and result states

The default appearance is the resting state. Hover and press are temporary feedback. Click runs the icon motion sequence and is not a persistent result state. Touch input skips hover. Active is app-owned selection and can persist independently.

Loading, success, error and disabled are opt-in web icon props. The icon never starts requests or infers outcomes. Set status="loading" while an app operation is pending, then "success" or "error" from its result. Clear status when appropriate. Loading shows a spinner and sets aria-busy. Success and error recolor the icon using --mi-success and --mi-error. Disabled dims the icon and blocks hover, press and click. Pair color feedback with visible text or an accessible live region. Flutter 0.3.0-alpha.1 supports ModernIconStatus and disabled. React Native supports disabled. For React Native, SwiftUI and Compose, render request feedback in the host app.

\`\`\`tsx
const [status, setStatus] = useState<"loading" | "success" | "error">("loading");

<Bookmark status={status} />
\`\`\`

For a complete request lifecycle, see the “Web interaction and result states” section in /documentation.

## Native renderer behavior

Native renderers use a 24-unit drawing grid, a default 1.25-unit stroke, outline and filled variants, and sampled tap animation. The app owns active selection. Repeated taps replay motion. Native implementations switch between outline and filled geometry and respect reduced motion. Web hover and liquid-fill transitions do not apply to these native renderers. Native packages include the full catalog.

## Native integration examples
`;

export function projectReference(): string {
  const native = Object.entries(mobileGuides).map(([, guide]) => [
    `### ${guide.title}`,
    guide.description,
    ...guide.steps.map((step, index) => guide.commands[index] ? `${step}\n\n\`\`\`\n${guide.commands[index]}\n\`\`\`` : step),
    `Resource: ${guide.link}`,
    `\`\`\`\n${guide.example}\n\`\`\``,
  ].join("\n\n")).join("\n\n");

  return [
    projectOverview,
    native,
    `### SwiftUI

Add ${swiftPackage} in Xcode using exact version ${swiftVersion} and link ModernIcon. Supports iOS 15+ and macOS 12+.

\`\`\`swift
import SwiftUI
import ModernIcon

struct SaveButton: View {
    @State private var saved = false
    var body: some View {
        ModernIcon("bookmark", size: 44, color: .blue, active: saved, label: "Save") {
            saved.toggle()
        }
    }
}
\`\`\`

## Native verification

- React Native: run npm test in native/react-native after installing its dependencies.
- Swift: run swift test from the repository root with Xcode installed.
- Android: run gradle -p native/compose assembleDebug with JDK 17 and Android SDK 35.
- Flutter: run flutter test in native/flutter.
- Verify accessibility labels, reduced motion, rapid taps and selection on devices.

## Licensing

Code and original artwork are MIT licensed. Brand marks belong to their respective owners. Consult LICENSE and THIRD-PARTY-MARKS.md before distribution.`,
  ].join("\n\n");
}
