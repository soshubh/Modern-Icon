import { DEFAULT_STROKE, ICONS } from "./icons";
import react from "../../library/package.json";
import vue from "../../packages/vue/package.json";
import svelte from "../../packages/svelte/package.json";
import web from "../../packages/web/package.json";

export const packages = [
  { label: "JavaScript / Web components", pkg: web },
  { label: "React 18–19 / Next.js", pkg: react },
  { label: "Vue 3 / Nuxt", pkg: vue },
  { label: "Svelte 5 / SvelteKit", pkg: svelte },
].map(({ label, pkg }) => ({
  label,
  name: pkg.name,
  npmUrl: `https://www.npmjs.com/package/${pkg.name}`,
  install: `npm install ${pkg.name}`,
  archive: `/${pkg.name}-${pkg.version}.tgz`,
}));
export const offlineInstall = "For offline or local installs only, save the matching archive in vendor/. Run npm install ./vendor/<filename> with the actual filename.";
export const script = "/modern-icon.js";
export const licenseNotice = "All four packages are MIT licensed. The license covers the code and original artwork. Brand marks belong to their respective owners and are included for identification only.";
export const objective = "Integrate Modern Icon into the requested part of my web project. Inspect the code first, make the changes, then run the project’s checks.";

export const selectionRule = "The state prop controls motion. The active prop controls whether an outline icon stays filled. Your app owns the selection. A click alone never saves it.";

export function guide(origin = "") {
  return [
    {
      id: "detect",
      title: "Detect the project",
      paragraphs: [
        "Find the target app in the workspace. Read its manifest, lockfile, entry points, templates, build config and existing icon components. Identify the actual renderer and server/client boundaries. Use the project’s package manager and design tokens. If you cannot inspect files, ask for the manifest and entry point.",
        "Choose the matching framework package below. For Angular, Astro, other browser frameworks or unsupported framework versions, use the JavaScript package. For plain HTML or a CMS without a bundler, use the standalone script. Choose one integration per app.",
      ],
    },
    {
      id: "install",
      title: "Install the library",
      paragraphs: [
        licenseNotice,
        "Reuse a compatible existing installation. Choose one npm package for your framework and use your project’s package manager. Skip installation for standalone HTML.",
      ],
      code: packages.map(({ label, install }) =>
        `# ${label}\n${install}`
      ).join("\n\n"),
    },
    {
      id: "selection",
      title: "Motion and selection",
      paragraphs: [
        selectionRule,
        "Bind active and aria-pressed to the same boolean for a Like button. If saving fails, restore the previous value. For actions like Share or Download, omit active. React can briefly fill an uncontrolled outline during a click. Pass active={false} to keep it outlined.",
        "In 0.2.0, automatic motion in Vue, Svelte and web components can overwrite the fill. The Vue, Svelte and web examples set state explicitly and return it to idle after the Heart animation. Only the button changes the selection.",
      ],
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
import { ref, onUnmounted } from "vue";
import { Heart } from "modern-icon-vue";

const liked = ref(false);
const motion = ref("idle");
let timer;
function toggleLike() {
  liked.value = !liked.value;
  motion.value = "click";
  clearTimeout(timer);
  timer = setTimeout(() => { motion.value = "idle"; }, 650);
}
onUnmounted(() => clearTimeout(timer));
</script>

<template>
  <button type="button" :aria-pressed="liked" @click="toggleLike">
    <Heart :state="motion" :active="liked" /> Like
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
  import { onDestroy } from "svelte";
  import { Heart } from "modern-icon-svelte";

  let liked = $state(false);
  let motion = $state("idle");
  let timer;
  function toggleLike() {
    liked = !liked;
    motion = "click";
    clearTimeout(timer);
    timer = setTimeout(() => { motion = "idle"; }, 650);
  }
  onDestroy(() => clearTimeout(timer));
</script>

<button type="button" aria-pressed={liked} onclick={toggleLike}>
  <Heart state={motion} active={liked} /> Like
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
  <modern-icon name="heart" state="idle" active="false"></modern-icon>
  Like
</button>

<script type="module">
  import "modern-icon/icons/heart";

  const button = document.querySelector("#like");
  const heart = button.querySelector("modern-icon");
  let timer;
  button.addEventListener("click", () => {
    const liked = button.getAttribute("aria-pressed") !== "true";
    button.setAttribute("aria-pressed", String(liked));
    heart.setAttribute("active", String(liked));
    heart.setAttribute("state", "click");
    clearTimeout(timer);
    timer = setTimeout(() => heart.setAttribute("state", "idle"), 650);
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
        `Defaults are size 24, variant outline, inherited color and stroke width ${DEFAULT_STROKE}. Use filled for solid icons. Set strokeWidth in React, Vue or Svelte and stroke-width in HTML. Use delay with a CSS time such as 120ms for staggered clicks. Set active to true on a selected tab or toggle to fill the outline with an animated liquid, and false to drain it; in HTML use active=\"true\" or active=\"false\".`,
        "Omit state for automatic animation. For controlled animation use idle, hover, press or click, then reset to idle after the animation. Keep reduced motion support. Label icon-only buttons and hide decorative icons from assistive technology. For a meaningful standalone web component, use role=\"img\" and aria-label.",
      ],
    },
    {
      id: "catalog",
      title: `Available icons (${ICONS.length})`,
      paragraphs: ["Each row pairs a React, Vue or Svelte export with the corresponding HTML name."],
      code: ICONS.map(({name, slug}) => name.padEnd(16) + slug).join("\n"),
    },
    {
      id: "verify",
      title: "Verify the result",
      paragraphs: [
        "Check outline and filled rendering, inherited color, pointer and keyboard interactions, reduced motion and hydration. Run the app’s type check, lint, tests and production build where available. Report changed files and any unverified behavior. Keep unrelated icons and dependencies intact.",
      ],
    },
  ];
}

export function instructions(origin: string, concise = false) {
  const sections = guide(origin);
  const body = concise ? sections.slice(0, 2) : sections;
  return [
    "# Modern Icon", objective,
    ...body.map(section => [
      "## " + section.title, ...section.paragraphs,
      ...(section.code ? ["```\n" + section.code + "\n```"] : []),
      ...(section.id === "install" ? [
        offlineInstall,
        packages.map(({ name, archive }) => `- [${name}](${origin}${archive})`).join("\n"),
      ] : []),
    ].join("\n\n")),
    ...(concise ? [`Read the complete API, framework examples and icon list at ${origin}/llms-full.txt before editing. Standalone module: ${origin}${script}`] : []),
  ].join("\n\n") + "\n";
}
