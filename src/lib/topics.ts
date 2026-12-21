import { mobileGuidePath, mobilePlatforms, packages } from "./guide";

type Topic = {
  slug: string;
  title: string;
  answer: string;
  example: string;
  test: string;
  icons: string[];
  section?: string;
  framework?: string;
};

const design: Topic[] = [
  {
    slug: "svg-vs-png", title: "SVG or PNG? How to choose an icon format",
    answer: "Use SVG for scalable interface icons and PNG when your destination needs a fixed-size image. Both downloads capture a static design.",
    example: "A logo in a responsive header may appear at several sizes. SVG stores its paths, so the browser can redraw the curves at each size. For a 24 px icon in an email template that requires a bitmap, a 48 px PNG provides two pixels per display pixel.",
    test: "Open Camera and download both formats. Compare them at 24 px, then enlarge each to 128 px. For motion on click, copy the React component and include its stylesheet.",
    icons: ["camera", "image", "download"],
  },
  {
    slug: "outline-vs-filled", title: "When to use outline and filled icons",
    answer: "Outline icons keep repeated controls visually light. A filled icon can distinguish a selected tab, a saved item or a favorite.",
    example: "In a tab bar, fill only the current destination. In a list of articles, several bookmarks can be filled at once. Derive each bookmark from its own saved value so selecting one never clears the others.",
    test: "Select a bookmark and move the pointer away. The filled shape should persist. Toggle it again and compare the empty space inside the outline at a small size.",
    icons: ["bookmark", "home", "star"], section: "tabs",
  },
  {
    slug: "animated-vs-interactive", title: "Animated vs interactive icons",
    answer: "An animated icon changes over time. An interactive icon responds to input. A spinning loader can animate without input, while a mute button can change instantly without animation.",
    example: "For a media player, use a brief press response to acknowledge a tap. Change the playback control from Play to Pause when playback starts. Use a loading indicator if the player has to buffer first.",
    test: "Try Play, Pause and Volume. Compare a quick press with a held press. On a touchscreen, check that the action still makes sense without a hover preview.",
    icons: ["play", "pause", "volume"],
  },
  {
    slug: "accessible-icon-buttons", title: "How to make icon buttons accessible",
    answer: "Give the button a clear action name, support keyboard input and expose its state. A tooltip or a change in color alone can leave the action unclear.",
    example: "For an icon-only favorite toggle, keep the accessible name “Favorite” stable and change aria-pressed between true and false. For a one-time download action, use a button labeled “Download” without a pressed state.",
    test: "Tab to the Heart example. Activate it with Space and Enter. Check that focus stays visible and the selected shape remains clear with reduced motion enabled.",
    icons: ["heart", "star", "bookmark"], section: "react",
  },
  {
    slug: "icon-sizes-and-strokes", title: "How to size SVG icons and balance stroke width",
    answer: "Choose the display size first. Then compare the visual weight of different shapes at that size before changing individual stroke widths.",
    example: "On a 24-unit grid, a 1.5-unit stroke renders at 1 px when the icon is 16 px wide and at 2 px when it is 32 px wide. Dense shapes such as Settings can lose their inner gaps before a simple Plus does.",
    test: "Compare the gaps in Settings, Plus and Search. Open their previews and increase the stroke. Stop when the smallest gap starts to close, then compare the set again at its intended display size.",
    icons: ["settings", "plus", "search"],
  },
  {
    slug: "loading-success-error", title: "How to show loading, success and error states",
    answer: "Use an icon to show progress and pair it with a short status message. Show success only after the action finishes, and give people a way to retry on error.",
    example: "For a save button, keep the bookmark unfilled while the request is pending. Disable repeat submissions, announce “Saving” and fill the bookmark only when the save succeeds. If it fails, keep the original selection and re-enable the button.",
    test: "Open Bookmark and compare Loading, Success and Error in the state picker. In your app, test a slow connection and a failed request separately.",
    icons: ["bookmark", "check", "alert"], section: "states",
  },
  {
    slug: "iconography-vs-illustration", title: "Iconography vs illustration in UI design",
    answer: "An icon identifies an action, object or state at a glance. An illustration can explain a situation or tell a story with more detail.",
    example: "An empty inbox might use an illustration of a mailbox to explain why the screen is empty. The toolbar still needs a simple envelope for mail and a separate arrow for reply. Reusing the entire illustration there would hide the distinction.",
    test: "Compare Mail, Inbox and Reply. Cover their labels and describe the action each suggests. If two symbols suggest the same task, add a visible label or choose a clearer shape.",
    icons: ["mail", "inbox", "reply"],
  },
  {
    slug: "figma-to-code", title: "How to take icons from Figma to code",
    answer: "Use an editable vector in the design file. For the working interface, share the icon name, visual settings and the behavior that should follow each action.",
    example: "For a notification control, specify Bell at 24 px in the outline style and BellOff when muted. A static SVG preserves the drawing. The app must decide when to change the icon and how to label the button.",
    test: "Compare Bell and BellOff. Open either preview to copy a static SVG or React code. When handing off the design, include the default, muted and disabled states.",
    icons: ["bell", "belloff", "settings"],
  },
];

const web: Topic[] = [
  {
    slug: "react-icons", title: "Animated icons in React and Next.js",
    framework: "React", section: "react", icons: ["heart", "bookmark", "star"],
    answer: "Import the icon by name and load the stylesheet once. For a Next.js toggle, keep the state and event handlers inside a client component.",
    example: "Put the motion handlers on the button so the padding and label respond just like the icon. Keep the selected value in React state and pass it to both active and aria-pressed.",
    test: "Press the text beside the Heart in your app. If only the shape responds, check where the handlers are attached. If the fill changes without movement, check the stylesheet and reduced motion setting.",
  },
  {
    slug: "vue-icons", title: "Animated icons in Vue 3 and Nuxt",
    framework: "Vue", section: "vue", icons: ["heart", "star", "bookmark"],
    answer: "Import a Vue icon in script setup and bind its active prop to a reactive value. The package includes the motion styles.",
    example: "In a Nuxt favorite button, bind the pressed state and the icon fill to the same ref. Reserve the button’s size while the browser loads the icon module to keep nearby text in place.",
    test: "Toggle the favorite and move the pointer away. If the icon stays filled after deselection, check that active is bound with a colon and receives a Boolean.",
  },
  {
    slug: "svelte-icons", title: "Animated icons in Svelte 5 and SvelteKit",
    framework: "Svelte", section: "svelte", icons: ["heart", "bookmark", "star"],
    answer: "Import a Svelte icon and use $state for a selection that should persist after the click animation ends.",
    example: "For a reading list, keep the saved value on each article or in a set keyed by article ID. Sharing a single Boolean across the whole list would fill every bookmark together.",
    test: "Save one article, sort the list and check that the selected icon follows the article. Use a keyed each block to preserve the association.",
  },
  {
    slug: "javascript-icons", title: "Animated SVG icons in HTML and JavaScript",
    framework: "Web", section: "html", icons: ["heart", "send", "menu"],
    answer: "Register the modern-icon web component once and choose an icon with its name attribute. Plain HTML pages can load the browser module directly.",
    example: "On a CMS page, put the module script in the shared template. Use the custom element inside a native button and give the button an action label so it remains understandable while JavaScript loads.",
    test: "Check the button in a fresh browser tab. If the custom element stays empty, verify that the module URL loads successfully and the CMS kept the element in the rendered HTML.",
  },
];

export const topics = [...design, ...web];
export const guideGroups = [
  { title: "Design and interaction", links: [
    { href: "/iconography", label: "What is iconography?" },
    { href: "/create", label: "How to create an interactive SVG icon" },
    ...design.map(topicLink),
  ] },
  { title: "Web and mobile development", links: [
    ...web.map(topicLink),
    ...mobilePlatforms.map(({ id, label }) => ({ href: mobileGuidePath(id), label: `Animated icons in ${label}` })),
  ] },
  { title: "Tools and resources", links: [
    { href: "/compare", label: "Compare icon libraries" },
    { href: "/documentation", label: "Installation and API reference" },
    { href: "/figma", label: "Modern Icon for Figma" },
    { href: "/mcp", label: "Icon search and code generation with MCP" },
    { href: "/changelog", label: "Release history" },
  ] },
];

function topicLink({ slug, title }: Topic) {
  return { href: `/guides/${slug}`, label: title };
}

export function topicPackage(topic: Topic) {
  return packages.find(pkg => pkg.framework === topic.framework);
}
