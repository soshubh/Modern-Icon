import { guide, licenseNotice, mobileGuide, mobilePlatforms, packages, script, selectionRule } from "./guide";
import webPackage from "../../packages/web/package.json";
import { DEFAULT_STROKE, ICONS } from "./icons";

export type Link = { label: string; href: string; note?: string };

export type Node =
  | { kind: "eyebrow"; text: string }
  | { kind: "title"; text: string }
  | { kind: "text"; text: string; strong?: boolean }
  | { kind: "group"; title: string; links: Link[] }
  | { kind: "links"; links: Link[] }
  | { kind: "cta"; links: Link[] }
  | { kind: "row"; items: string[] }
  | { kind: "item"; title: string; text: string; example?: string }
  | { kind: "code"; label?: string; code: string }
  | { kind: "table"; head: string[]; rows: string[][] };

export type Section = { id?: string; nodes: Node[] };

const FRAMEWORKS = ["react", "tabs", "vue", "svelte", "web"];

export function machinePage(origin: string): Section[] {
  const url = (path: string) => origin + path;
  const sections = guide(origin);
  const frameworks = sections.filter((s) => FRAMEWORKS.includes(s.id));

  return [
    {
      nodes: [
        { kind: "text", strong: true, text: `Modern Icon ${webPackage.version}: ${ICONS.length} animated icons for React, Vue, Svelte and the web.` },
        { kind: "links", links: [{ label: "Browse the library", href: url("/#library") }] },
      ],
    },
    {
      nodes: [
        { kind: "text", strong: true, text: "MODERN ICON" },
        { kind: "group", title: "Pages", links: [
          { label: "Icons", href: url("/#library") },
          { label: "Iconography", href: url("/iconography") },
          { label: "Documentation", href: url("/documentation") },
        ] },
        { kind: "group", title: "Packages", links: packages.map((p) => ({ label: p.label, href: p.npmUrl })) },
        { kind: "group", title: "Machine", links: [
          { label: "llms.txt", href: url("/llms.txt") },
          { label: "llms-full.txt", href: url("/llms-full.txt") },
          { label: "Browser module", href: url(script) },
        ] },
        { kind: "cta", links: [{ label: "EXPLORE ICONS", href: url("/#library") }, { label: "READ THE DOCS", href: url("/documentation") }] },
      ],
    },
    {
      nodes: [
        { kind: "text", strong: true, text: "Icons that react." },
        { kind: "text", text: "Outline and filled icons with hover, press and click animations, plus an active state that fills selected icons. Designed once, used everywhere." },
        { kind: "cta", links: [{ label: "START BUILDING", href: "#start" }] },
      ],
    },
    {
      nodes: [
        { kind: "title", text: "Works where you build" },
        { kind: "text", text: "One drawing shared across four web packages and four native previews." },
        { kind: "row", items: ["React", "Next.js", "Vue", "Nuxt", "Svelte", "SvelteKit", "Astro", "Angular", "Plain HTML"] },
      ],
    },
    {
      nodes: [
        { kind: "title", text: "Every state, designed" },
        { kind: "text", text: selectionRule },
        { kind: "item", title: "Default", text: `Calm at rest. Every icon sits on a 24-unit grid with a 2-unit margin and a ${DEFAULT_STROKE} stroke.`, example: "<Heart />" },
        { kind: "item", title: "Hover", text: "A small lift, tilt or nudge tells people the icon is interactive.", example: '<Heart state="hover" />' },
        { kind: "item", title: "Press", text: "Icons squash under the pointer, so taps feel physical.", example: '<Heart state="press" />' },
        { kind: "item", title: "Click", text: "A unique animation per icon: the bell rings, the heart beats, the paper plane flies.", example: '<Bell state="click" />' },
        { kind: "item", title: "Active", text: "Bind active to the current route or toggle value. Clicking animates the icon without changing that value.", example: "<Home active={isHome} />" },
      ],
    },
    {
      nodes: [
        { kind: "title", text: "Two styles, one drawing" },
        { kind: "text", text: "Outline and filled share the same geometry, so switching style never shifts the layout. Brand marks stand bare in outline and sit in a rounded tile when filled." },
        { kind: "table", head: ["Property", "Default", "Options"], rows: [
          ["size", "24", "any number"],
          ["variant", "outline", "outline, filled"],
          ["strokeWidth", String(DEFAULT_STROKE), "1 to 2.5"],
          ["state", "automatic", "idle, hover, press, click"],
          ["active", "unset", "true, false"],
          ["color", "currentColor", "any CSS color"],
        ] },
      ],
    },
    {
      nodes: [
        { kind: "title", text: "Designed to compose" },
        { kind: "text", text: "Pick the package that matches your framework. Styles and registration are included, and icons animate on pointer and keyboard input." },
        ...frameworks.map((s): Node => ({ kind: "code", label: s.title.toUpperCase(), code: s.code ?? "" })),
      ],
    },
    {
      nodes: [
        { kind: "eyebrow", text: "OUR ICONS" },
        { kind: "title", text: `${ICONS.length} icons, one grid` },
        { kind: "text", text: "Actions, navigation, media, commerce, technology and brand marks. Every icon ships as React, Vue and Svelte components, a web component, and SVG or PNG downloads." },
        { kind: "row", items: ICONS.map((icon) => icon.name) },
        { kind: "cta", links: [{ label: "BROWSE ALL ICONS", href: url("/#library") }] },
      ],
    },
    {
      nodes: [
        { kind: "title", text: "Packages" },
        { kind: "text", text: licenseNotice },
        { kind: "table", head: ["Package", "Use with"], rows: packages.map((p) => [p.name, p.label]) },
        { kind: "links", links: packages.map((p) => ({ label: p.install, href: p.npmUrl })) },
      ],
    },
    {
      id: mobileGuide.id,
      nodes: [
        { kind: "title", text: mobileGuide.title },
        { kind: "links", links: Array.from(new Map(mobilePlatforms.map(({ href, link }) => [href, link])), ([href, label]) => ({ href: href.startsWith("/") ? url(href) : href, label })) },
        ...mobileGuide.paragraphs.map((text): Node => ({ kind: "text", text })),
      ],
    },
    {
      id: "start",
      nodes: [
        { kind: "title", text: "Start building" },
        { kind: "text", text: "Hand the setup to your coding agent. It reads the guide, detects your framework, installs the right package and verifies the result." },
        { kind: "code", label: "Agent onboarding prompt:", code: `Use curl or web fetch to read ${url("/llms-full.txt")} and follow it to add Modern Icon to this project.` },
        { kind: "cta", links: [{ label: "READ THE DOCS", href: url("/documentation") }] },
      ],
    },
    {
      nodes: [
        { kind: "title", text: "FAQs" },
        { kind: "item", title: "What is Modern Icon?", text: `A library of ${ICONS.length} animated icons. Each one has outline and filled styles, its own hover, press and click motion, and an active state for selected icons.` },
        { kind: "item", title: "Which package should I use?", text: "modern-icon-react for React and Next.js, modern-icon-vue for Vue and Nuxt, modern-icon-svelte for Svelte and SvelteKit, and modern-icon for other web apps. React Native and Expo use modern-icon-native@alpha. SwiftUI uses the GitHub Swift package at 0.3.0-alpha.0. Flutter uses modern_icon from pub.dev. Android Compose currently uses the local source module." },
        { kind: "item", title: "Can I use it without a framework?", text: `Yes. Load ${url(script)} once and write <modern-icon name="heart"></modern-icon>. It listens to its nearest button or link.` },
        { kind: "item", title: "How do I animate a whole button?", text: "In React, spread the handlers from useIconState on the button and pass its state to the icon." },
        { kind: "item", title: "Does it respect reduced motion?", text: "Yes. With prefers-reduced-motion, icons stay still and fills switch instantly." },
        { kind: "item", title: "Can I download icons?", text: "Yes. Open any icon in the library to copy it as SVG, TSX, React or a prompt, or download SVG, TSX or PNG in any color and resolution." },
      ],
    },
    {
      nodes: [
        { kind: "title", text: "Where agents find answers" },
        { kind: "links", links: [
          { label: "Icons", href: url("/#library") },
          { label: "Iconography", href: url("/iconography") },
          { label: "Documentation", href: url("/documentation") },
          { label: "llms.txt", href: url("/llms.txt") },
          { label: "llms-full.txt", href: url("/llms-full.txt") },
          { label: "Browser module", href: url(script) },
        ] },
      ],
    },
  ];
}

const md = ({ label, href, note }: Link) => `[${label}](${href})${note ? ` ${note}` : ""}`;

export function machineMarkdown(page: Section[]): string {
  return page.map(({ nodes }) => nodes.map((node) => {
    switch (node.kind) {
      case "eyebrow": return node.text;
      case "title": return `## ${node.text}`;
      case "text": return node.text;
      case "group": return `${node.title}:\n${node.links.map((l) => `- ${md(l)}`).join("\n")}`;
      case "links": return node.links.map((l) => `- ${md(l)}`).join("\n");
      case "cta": return node.links.map(md).join("\n");
      case "row": return node.items.join(" · ");
      case "item": return `### ${node.title}\n${node.text}${node.example ? `\nExample: \`${node.example}\`` : ""}`;
      case "code": return `${node.label ? node.label + "\n" : ""}\`\`\`\n${node.code}\n\`\`\``;
      case "table": return [node.head, node.head.map(() => "---"), ...node.rows].map((r) => `| ${r.join(" | ")} |`).join("\n");
    }
  }).join("\n\n")).join("\n\n") + "\n";
}
