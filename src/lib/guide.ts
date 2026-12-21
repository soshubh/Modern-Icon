import { clientSetups, setupIntro, setupPrompt, webHint } from "./mcp-setup";
import { mcpCommand, mcpLaunch } from "./mcp";
import { composeInstall, composeUrl, flutterInstall, mobileGuides, swiftPackage, swiftRelease, swiftVersion } from "./mobile-guides";
import { nativeFeedback } from "./native-feedback";
import sizes from "../../bundle-sizes.json";
import { DEFAULT_STROKE, ICONS } from "./icons";
import native from "../../native/react-native/package.json";
import react from "../../library/package.json";
import vue from "../../packages/vue/package.json";
import svelte from "../../packages/svelte/package.json";
import web from "../../packages/web/package.json";

// Release measurements from npm run size (decimal KB, framework runtimes external).
export const packages = [
  { label: "JavaScript / Web components", pkg: web, framework: "Web", gzipKB: Math.round(sizes["modern-icon"].gzip / 100) / 10 },
  { label: "React 18–19 / Next.js", pkg: react, framework: "React", gzipKB: Math.round(sizes["modern-icon-react"].gzip / 100) / 10 },
  { label: "Vue 3 / Nuxt", pkg: vue, framework: "Vue", gzipKB: Math.round(sizes["modern-icon-vue"].gzip / 100) / 10 },
  { label: "Svelte 5 / SvelteKit", pkg: svelte, framework: "Svelte", gzipKB: Math.round(sizes["modern-icon-svelte"].gzip / 100) / 10 },
].map(({ label, pkg, framework, gzipKB }) => ({
  framework,
  gzipKB,
  version: pkg.version,
  label,
  name: pkg.name,
  npmUrl: `https://www.npmjs.com/package/${pkg.name}`,
  install: `npm install ${pkg.name}`,
  archive: `/${pkg.name}-${pkg.version}.tgz`,
}));
export const offlineInstall = "For offline or local installs only, save the matching archive in vendor/. Run npm install ./vendor/<filename> with the actual filename.";
export const script = "/modern-icon.js";
export const licenseNotice = "All four web packages are MIT licensed. The license covers the code and original artwork. Brand marks belong to their respective owners and are included for identification only.";
export const objective = "Integrate Modern Icon into the requested part of my project. Inspect the code first, make the changes, then run the project’s checks.";

export const selectionRule = "On the web, state controls motion and your app controls selection. On outline icons, active=true keeps the icon filled and active=false keeps it outlined through hover, press, click and idle. The filled variant stays filled either way.";

const nativeInstall = mobileGuides["react-native"].commands[1];

export const mobilePlatforms = [
  {
    id: "react-native", label: "React Native",
    link: "npm ↗",
    href: mobileGuides["react-native"].link,
    install: nativeInstall,
    hint: "Install react-native-svg first. For Expo, run npx expo install react-native-svg.",
    setup: `React Native and Expo: In Expo, run npx expo install react-native-svg. In bare React Native, install a compatible react-native-svg 15.x. Then run ${nativeInstall} and import icons from ${native.name}. Rebuild bare apps after adding native dependencies. ${nativeFeedback["react-native"]}`,
  },
  {
    link: "GitHub ↗",
    href: swiftRelease,
    id: "swiftui", label: "SwiftUI",
    install: swiftPackage,
    hint: `In Xcode, add this package URL and select the exact version ${swiftVersion}. Link ModernIcon to your target.`,
    setup: `iOS 15+ and macOS 12+: In Xcode, add ${swiftPackage} using the exact version ${swiftVersion} and link the ModernIcon product. ` + nativeFeedback.swiftui,
  },
  {
    link: "Maven Central ↗",
    href: composeUrl,
    id: "compose", label: "Android Compose",
    install: composeInstall,
    hint: "Enable mavenCentral() and add this line to your app’s Gradle dependencies.",
    setup: `Android API 23+: Include mavenCentral() in dependencyResolutionManagement.repositories in settings.gradle.kts. Add ${composeInstall} to dependencies in the app’s build.gradle.kts and sync Gradle. ${nativeFeedback["android-compose"]}`,
  },
  {
    link: "pub.dev ↗",
    href: mobileGuides.flutter.link,
    id: "flutter", label: "Flutter",
    install: flutterInstall,
    hint: "Run this command in your Flutter app directory.",
    setup: `Flutter: Run ${flutterInstall}. ${nativeFeedback.flutter}`,
  },
];

export function mobileGuidePath(id: (typeof mobilePlatforms)[number]["id"]) {
  if (id === "swiftui") return "/swiftui";
  return id === "compose" ? "/mobile/android-compose" : `/mobile/${id}`;
}

export const mobileGuide = {
  id: "mobile",
  title: "Mobile apps (alpha)",
  paragraphs: [
    "React Native and Expo use the npm alpha, SwiftUI uses the GitHub version tag through Swift Package Manager, and Flutter uses the pub.dev alpha. Android Compose uses Maven Central.",
    ...mobilePlatforms.map(platform => platform.setup),
    "Pass a tap handler to play motion and bind active to your app’s selection. Verify taps, selection and reduced motion on the target platform. The remaining examples use web APIs.",
  ],
};

export const catalogNames = [
  "Component        Icon name        Keywords",
  ...ICONS.map(({ name, slug, tags }) => name.padEnd(16) + slug.padEnd(17) + tags.join(", ")),
].join("\n");

export function guide(origin = ""): Array<{ id: string; title: string; paragraphs: string[]; code?: string }> {
  return [
    {
      id: "detect",
      title: "Detect the project",
      paragraphs: [
        "Find the target app in the workspace. Read its manifest, lockfile, entry points, templates, build config and existing icon components. Identify the actual renderer and server/client boundaries. Use the project’s package manager and design tokens. If you cannot inspect files, ask for the manifest and entry point.",
        "For native apps, follow only the mobile installation instructions below. For mobile websites, use the web packages. For Angular, Astro, other browser frameworks or unsupported framework versions, use the JavaScript package. For plain HTML or a CMS without a bundler, use the standalone script. Choose one integration per app.",
      ],
    },
    {
      id: "install",
      title: "Install for the web",
      paragraphs: [
        licenseNotice,
        "Reuse a compatible existing installation. Choose one npm package for your framework and use your project’s package manager. Skip installation for standalone HTML.",
      ],
      code: packages.map(({ label, install }) =>
        `# ${label}\n${install}`
      ).join("\n\n"),
    },
    {
      id: "mcp",
      title: "MCP server",
      paragraphs: [
        `${setupIntro} ${webHint}`,
        `Optional setup prompt for a user to paste into an assistant (only configure MCP when requested):\n${setupPrompt}`,
        `For local stdio settings use the launch command ${mcpCommand}. Separate fields use ${mcpLaunch.command} with arguments ${JSON.stringify(mcpLaunch.args)}.`,
        `Or choose your assistant at ${origin || "https://icon.whimsaas.online"}/mcp#connect.`,
        ...clientSetups.map(client => [client.name, client.hint, client.value].join("\n")),
        "Use search_icons or list_icons to discover icons and get_icon to confirm a name. Use get_installation and get_code for the target platform, get_svg for static artwork and get_documentation for guide topics.",
        "MCP 0.2.0+ supports every icon on all eight platforms. Use get_interactive_code with any icon name or slug and a platform. For the full catalog call get_catalog_code with the platform, passing nextOffset as offset until it returns null. Keep the package motion and bind active to the selection or current route. Use get_animation for web keyframes and get_animated_svg for a script-free outline preview. On older servers, use get_code and get_documentation with topic states.",
        ...(origin ? [`Setup instructions: ${origin}/mcp`] : []),
      ],
    },
    mobileGuide,
    {
      id: "selection",
      title: "Motion and selection",
      paragraphs: [
        selectionRule,
        "Bind active and aria-pressed to the same boolean on a toggle. The first click selects the icon and the second clears it. Both clicks animate. If saving fails, restore the previous value.",
        "Omit state for automatic motion. For actions like Share or Download, set active to false to keep the outline. React briefly fills an outline on click when active is omitted.",
      ],
    },
    {
      id: "states",
      title: "Web interaction and result states",
      paragraphs: [
        "The default appearance is the resting state. Hover and press are temporary pointer or keyboard feedback. A click runs the icon’s motion sequence; it is not a persistent result state. On touch screens, the sequence skips hover. Active is persistent selection controlled by your app.",
        "Loading, success and error are optional status presentations. The icon does not start a request or infer a result. Set status to loading while your app waits, then set it to success or error after the operation completes. Clear status when the result message should disappear. Disabled is also controlled by your app and prevents interaction.",
        "Loading replaces the icon with a spinner and marks it busy. Success and error recolor it using --mi-success and --mi-error. Pair these visual cues with readable text or an accessible live region so the result is clear without color. Keep disabled on while a request is in progress if repeat actions should be blocked.",
      ],
      code: `"use client";
import { useState } from "react";
import { Bookmark } from "modern-icon-react";

type Status = "loading" | "success" | "error" | undefined;

export function SaveButton() {
  const [status, setStatus] = useState<Status>();
  const [message, setMessage] = useState("");

  async function save() {
    setStatus("loading");
    setMessage("Saving…");
    try {
      await saveItem();
      setStatus("success");
      setMessage("Saved");
    } catch {
      setStatus("error");
      setMessage("Could not save. Try again.");
    }
  }

  return (
    <>
      <button type="button" onClick={save} disabled={status === "loading"}>
        <Bookmark status={status} />
        Save
      </button>
      <p role="status" aria-live="polite">{message}</p>
    </>
  );
}`,
    },
    {
      id: "react",
      title: "React and Next.js",
      paragraphs: [
        "For React 18 or 19, import the stylesheet once in the app entry or root layout. Use named imports. Icons animate automatically on pointer input. To animate the entire button, put the hook in a client component, spread its handlers on the button and pass state to the icon. Preserve existing actions.",
      ],
      code: `"use client";
import { useState } from "react";
import "modern-icon-react/styles.css";
import { Heart, useIconState } from "modern-icon-react";

export function LikeButton() {
  const [liked, setLiked] = useState(false);
  const { state, handlers } = useIconState();
  return (
    <button type="button" {...handlers} aria-pressed={liked}
      onClick={() => setLiked(value => !value)}>
      <Heart state={state} active={liked} /> Like
    </button>
  );
}`,
    },
    {
      id: "tabs",
      title: "Tab bar in React",
      paragraphs: ["Pass the current pathname from your router to the tab bar. Both links read the same value, so navigating to Saved clears Home. Back and Forward follow the same rule."],
      code: `import { Home, Bookmark } from "modern-icon-react";

export function TabBar({ currentPath }) {
  return (
    <nav aria-label="Main">
      <a href="/" aria-current={currentPath === "/" ? "page" : undefined}>
        <Home active={currentPath === "/"} /> Home
      </a>
      <a href="/saved" aria-current={currentPath === "/saved" ? "page" : undefined}>
        <Bookmark active={currentPath === "/saved"} /> Saved
      </a>
    </nav>
  );
}`,
    },
    {
      id: "vue",
      title: "Vue and Nuxt",
      paragraphs: [
        "For Vue 3, import components directly in script setup. The package registers the web component and includes motion styles. No compiler configuration is needed. The SVG appears when the browser loads the module.",
      ],
      code: `<script setup>
import { ref } from "vue";
import { Heart } from "modern-icon-vue";

const liked = ref(false);
function toggleLike() {
  liked.value = !liked.value;
}
</script>

<template>
  <button type="button" :aria-pressed="liked" @click="toggleLike">
    <Heart :active="liked" /> Like
  </button>
</template>`,
    },
    {
      id: "svelte",
      title: "Svelte and SvelteKit",
      paragraphs: [
        "Use Svelte 5 with a Svelte-aware bundler. Registration and styles are included. The server renders the element and the browser draws the SVG.",
      ],
      code: `<script>
  import { Heart } from "modern-icon-svelte";

  let liked = $state(false);
  function toggleLike() {
    liked = !liked;
  }
</script>

<button type="button" aria-pressed={liked} onclick={toggleLike}>
  <Heart active={liked} /> Like
</button>`,
    },
    {
      id: "web",
      title: "Web components",
      paragraphs: [
        "For a bundled app, import only the icons it uses, such as `import \"modern-icon/icons/heart\"`; this registers that icon and keeps unused icon data out of the bundle. Import `modern-icon` only when the app needs to resolve icon names dynamically, because that entry registers the full catalog. The runtime includes animation CSS and needs no React runtime. For SSR, register on the client after mounting. Use attributes on the custom element. It listens to its nearest button or link.",
        "For Angular, add CUSTOM_ELEMENTS_SCHEMA to the consuming standalone component or NgModule and register in the browser entry. For Astro, use a processed script in a shared layout.",
      ],
      code: `<button id="like" type="button" aria-pressed="false">
  <modern-icon name="heart" active="false"></modern-icon>
  Like
</button>

<script type="module">
  import "modern-icon/icons/heart";

  const button = document.querySelector("#like");
  const heart = button.querySelector("modern-icon");
  button.addEventListener("click", () => {
    const liked = button.getAttribute("aria-pressed") !== "true";
    button.setAttribute("aria-pressed", String(liked));
    heart.setAttribute("active", String(liked));
  });
</script>`,
    },
    {
      id: "html",
      title: "Plain HTML and CMS",
      paragraphs: [
        `Download ${origin}${script} into the site’s public assets. Load it once from the same site and use the same custom element markup. Adjust the path to the site’s public base.`,
      ],
      code: `<script type="module" src="/modern-icon.js"></script>
<modern-icon name="bell" size="24" aria-hidden="true"></modern-icon>`,
    },
    {
      id: "api",
      title: "Appearance and motion",
      paragraphs: [
        `Defaults are size 24, variant outline, inherited color and stroke width ${DEFAULT_STROKE}. Use filled for solid icons. Set strokeWidth in React, Vue or Svelte and stroke-width in HTML. Use delay with a CSS time such as 120ms for staggered clicks. Set active to true on a selected tab or toggle to fill the outline with an animated liquid, and false to drain it; in HTML use active=\"true\" or active=\"false\". Use disabled and status (loading, success or error) for the remaining states.`,
        "Omit state for automatic animation. For controlled animation use idle, hover, press or click, then reset to idle after the animation. Keep reduced motion support. Label icon-only buttons and hide decorative icons from assistive technology. For a meaningful standalone web component, use role=\"img\" and aria-label.",
      ],
    },
    {
      id: "catalog",
      title: `Available icons (${ICONS.length})`,
      paragraphs: ["Each row pairs the web component export with the icon name. Use the export in React, Vue and Svelte. Use the lowercase icon name in HTML, React Native, SwiftUI, Android Compose and Flutter."],
      code: catalogNames,
    },
    {
      id: "verify",
      title: "Verify the result",
      paragraphs: [
        "Verify that selected icons stay filled and inactive icons stay outlined after click returns to idle. Check both directions of a toggle, inherited color, pointer and keyboard interactions, reduced motion and hydration. Run the app’s type check, lint, tests and production build where available. Report changed files and any unverified behavior. Keep unrelated icons and dependencies intact.",
      ],
    },
  ];
}

export function instructions(origin: string) {
  return [
    "# Modern Icon", objective,
    ...guide(origin).map(section => [
      "## " + section.title, ...section.paragraphs,
      ...(section.code ? ["```\n" + section.code + "\n```"] : []),
      ...(section.id === "mobile" ? mobilePlatforms.map(p => `[${p.label} guide](${origin}${mobileGuidePath(p.id)}) · [Package](${p.href})`) : []),
      ...(section.id === "install" ? [
        offlineInstall,
        packages.map(({ name, archive }) => `- [${name}](${origin}${archive})`).join("\n"),
      ] : []),
    ].join("\n\n")),
  ].join("\n\n") + "\n";
}
