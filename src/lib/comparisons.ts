type Comparison = {
  slug: string;
  name: string;
  sources: [string, string][];
  strength: string;
  modern: string;
  workflow: { motion: string; web: string; mobile: string; figma: string; assistant: string };
  rows: [string, string, string][];
  task: string;
  advice: string;
  icons: string[];
  next: [string, string];
};

export const comparisons: Comparison[] = [
  {
    slug: "lucide", name: "Lucide",
    sources: [["Lucide features", "https://lucide.dev/"]],
    strength: "A consistent stroke-based UI with tree-shakable imports",
    modern: "You want a button to react to input and keep its selected appearance after the animation ends.",
    workflow: {
      motion: "Animate a stroke or path with CSS when the control changes state.",
      web: "Import individual components for React, Vue or Svelte, or use vanilla JavaScript.",
      mobile: "Use Lucide React Native for the same stroke style on mobile.",
      figma: "Bring the SVG into Figma and adjust the vector strokes.",
      assistant: "Ask for a named component import and stroke props from the Lucide package.",
    },
    rows: [
      ["Visual control", "Adjust color, size and stroke width while previewing outline or filled artwork.", "Tune size, color and stroke width across a line icon family."],
      ["Component choice", "Use the React component with active for selection and state for transient motion.", "Import just the symbols you use from a tree-shakable library."],
      ["Design review", "Compare a bookmark at rest, on press and after saving.", "Start by matching line weight to surrounding labels and controls."],
    ],
    task: "Design a reading list",
    advice: "If your toolbar already uses Lucide, keep its familiar outlines unless the interaction needs more feedback. Try a Modern Icon bookmark beside the current toolbar first. Save an article, move focus away and check whether the saved item is still easy to spot.",
    icons: ["bookmark", "heart", "star"], next: ["Build a React toggle", "/guides/react-icons"],
  },
  {
    slug: "heroicons", name: "Heroicons",
    sources: [["Heroicons sizes and imports", "https://github.com/tailwindlabs/heroicons"]],
    strength: "Size-specific artwork for compact React and Vue interfaces",
    modern: "You want a single control to show hover, press and selection with the same component.",
    workflow: {
      motion: "Switch between outline and solid icons and add a transition to the button.",
      web: "Install the React or Vue package and import by size and style.",
      mobile: "Use the SVG paths with a mobile vector renderer.",
      figma: "Copy the SVG at the intended size for a toolbar or menu.",
      assistant: "Specify the size and style so the assistant picks the right import path.",
    },
    rows: [
      ["Small icons", "Scale a 24-unit drawing and adjust its stroke at the target size.", "Choose solid artwork designed on 16, 20 or 24 px grids."],
      ["Style selection", "Change the variant prop or bind active to the selected value.", "Choose separate 24 px outline and solid imports."],
      ["Frameworks", "Use React, Vue, Svelte or the browser component on the web.", "Use the official React or Vue packages, or copy SVG markup."],
    ],
    task: "Fit controls inside a compact table",
    advice: "Try the 16 px Heroicons solid set beside a dense column label. For a row action such as starring an invoice, test the Modern Icon version at the same size. Keep the button target larger than the drawing and compare the filled star with the surrounding text.",
    icons: ["star", "filter", "sort"], next: ["Compare size and stroke weight", "/guides/icon-sizes-and-strokes"],
  },
  {
    slug: "phosphor", name: "Phosphor Icons",
    sources: [["Phosphor React weights and states", "https://github.com/phosphor-icons/react"], ["Phosphor React Native", "https://github.com/phosphor-icons/react-native"], ["Phosphor for Figma", "https://github.com/phosphor-icons/figma"]],
    strength: "A choice of six visual treatments, including duotone",
    modern: "The difference between a temporary press and a persistent selection matters more than extra visual weights.",
    workflow: {
      motion: "Change the weight on selection and animate the transition in the control.",
      web: "Use the React package to set weight, color and size across a subtree.",
      mobile: "Use Phosphor React Native to carry the same weights into mobile screens.",
      figma: "Use the Phosphor plugin to pick icons by weight.",
      assistant: "Ask for a weight change such as regular to fill and a shared IconContext.",
    },
    rows: [
      ["Style range", "Outline and filled variants with adjustable strokes.", "Thin, light, regular, bold, fill and duotone options."],
      ["Rating control", "Keep active tied to the rating and play the click motion on release.", "Switch a star between regular and fill weights to represent the rating."],
      ["Visual emphasis", "Use a symbol’s own movement to acknowledge input.", "Use duotone layers to separate foreground and background shapes."],
    ],
    task: "Choose a star for a rating widget",
    advice: "Both libraries can represent a selected star. Try Phosphor if ratings need different visual weights at rest. Try Modern Icon if a click should briefly emphasize the chosen star. Keep the stored rating separate from the preview shown during hover.",
    icons: ["star", "heart", "thumbsup"], next: ["Compare outline and filled states", "/guides/outline-vs-filled"],
  },
  {
    slug: "tabler-icons", name: "Tabler Icons",
    sources: [["Tabler catalog", "https://tabler.io/icons"], ["Tabler distribution formats", "https://github.com/tabler/tabler-icons"]],
    strength: "Broad symbol coverage for dashboards and specialist tools",
    modern: "Your dashboard has a few high-use controls where feedback helps people understand the result of an action.",
    workflow: {
      motion: "Use CSS to spin a loader or transition between status symbols.",
      web: "Choose components for React, Vue or Svelte, or load the webfont.",
      mobile: "Use the React Native package or convert the SVG for a native control.",
      figma: "Use the downloadable artwork in Figma for dense dashboards.",
      assistant: "Give the assistant a Tabler name and framework to generate the component import.",
    },
    rows: [
      ["Catalog", "Browse a focused collection by name or keyword and test each interaction.", "Search thousands of symbols with outline and filled filters."],
      ["Delivery", "Download SVG or PNG, or use components to keep motion.", "Choose individual assets, an SVG sprite, web fonts or framework packages."],
      ["Dashboard use", "Preview loading, success and error states for the same action.", "Check for precise symbols across a long list of tools and chart types."],
    ],
    task: "Plan an analytics toolbar",
    advice: "List every chart type before choosing a family. Tabler is useful when chart coverage drives the decision. For an export button, try Modern Icon’s Download in the state picker. A press should acknowledge the request, while success should wait for the export to finish.",
    icons: ["linechart", "piechart", "download"], next: ["Design loading and error feedback", "/guides/loading-success-error"],
  },
  {
    slug: "font-awesome", name: "Font Awesome",
    sources: [["Font Awesome React Native", "https://docs.fontawesome.com/web/use-with/react-native/"], ["Font Awesome Kits and styles", "https://fontawesome.com/"], ["Font Awesome animation utilities", "https://docs.fontawesome.com/web/style/animate/"]],
    strength: "Kit-based delivery and reusable animation utilities",
    modern: "You want the parts of a symbol to move in response to a particular interaction.",
    workflow: {
      motion: "Apply utilities such as spin, beat or shake to the chosen icon.",
      web: "Choose a Kit, a self-hosted setup or a framework component.",
      mobile: "Use the React Native component with the icon packs in your project.",
      figma: "Bring SVGs from your licensed pack into the design file.",
      assistant: "Specify the family, style and installed pack so generated code uses available icons.",
    },
    rows: [
      ["Animation style", "Each icon defines how its own parts move on interaction.", "Apply animation classes such as fa-spin and tune timing or direction."],
      ["Integration", "Use a package, a browser module or a static download.", "A Kit can load the chosen icons through a script."],
      ["Customization", "Preview motion and selection together in the gallery.", "Choose from multiple style families and reusable effects."],
    ],
    task: "Decide how a refresh control should move",
    advice: "A continuous spin is useful while a request is running. A brief response on press serves a different purpose. Try Refresh and Bell here to compare their individual movements. If the product already uses a Font Awesome Kit and only needs a spinner, its animation utilities may cover the job.",
    icons: ["refresh", "bell", "loader"], next: ["Compare animated and interactive icons", "/guides/animated-vs-interactive"],
  },
  {
    slug: "material-symbols", name: "Material Symbols",
    sources: [["Google’s Material Symbols guide", "https://developers.google.com/fonts/docs/material_symbols"]],
    strength: "Variable font control over weight, grade, fill and optical size",
    modern: "You want individually editable SVG paths and icon-specific motion that carries into component code.",
    workflow: {
      motion: "Animate the fill or weight axis of the variable font with CSS.",
      web: "Load a variable font and request only the symbols and axes you need.",
      mobile: "Use Android vector drawables or iOS assets from the catalog.",
      figma: "Import the SVG with the intended weight and optical size.",
      assistant: "Supply a symbol name and axis values to generate the font settings.",
    },
    rows: [
      ["Sizing", "Tune stroke and output size on the SVG grid.", "Set optical size separately from weight and grade."],
      ["Selection", "Bind active to the app’s selected value.", "Change the fill axis to transition between appearances."],
      ["Delivery", "Use an SVG or PNG download or a web or native component.", "Use Google Fonts, host the font yourself or take SVG assets."],
    ],
    task: "Match icons to a type scale",
    advice: "Compare a compact label with a large navigation title. Material Symbols lets you tune optical size for each context. With Modern Icon, check the stroke and internal gaps at each size, then test the selected state on a real navigation item.",
    icons: ["home", "search", "settings"], next: ["Explore the iconography grid", "/iconography"],
  },
  {
    slug: "bootstrap-icons", name: "Bootstrap Icons",
    sources: [["Bootstrap Icons installation and usage", "https://icons.getbootstrap.com/"]],
    strength: "SVG sprites and icon fonts in conventional HTML templates",
    modern: "You need an animated control on an existing HTML page and want to use a custom element.",
    workflow: {
      motion: "Swap the regular and filled glyphs and style the transition with CSS.",
      web: "Install bootstrap-icons or load the icon font from a CDN.",
      mobile: "Reuse individual SVGs through the mobile app’s asset pipeline.",
      figma: "Open the linked Figma library to place icons alongside Bootstrap controls.",
      assistant: "Ask for the bi class name or an SVG sprite reference for your template.",
    },
    rows: [
      ["HTML integration", "Register the browser module and add a modern-icon element.", "Reference an SVG sprite, embed an SVG or use a font class."],
      ["Dependencies", "Use static files without JavaScript or load the module for interactive behavior.", "The icons can be used independently of Bootstrap."],
      ["Repeated controls", "Bind selection to each control and let its icon respond to input.", "Reuse one sprite symbol across many rows through SVG use elements."],
    ],
    task: "Add actions to a server-rendered list",
    advice: "A sprite is a practical choice for a repeated attachment marker. For a save action, try a Modern Icon bookmark inside a labeled button. Test the page before the browser module loads so the button still explains its purpose.",
    icons: ["paperclip", "bookmark", "save"], next: ["Use icons in plain HTML", "/guides/javascript-icons"],
  },
  {
    slug: "remix-icon", name: "Remix Icon",
    sources: [["Remix Icon naming and sprites", "https://github.com/Remix-Design/RemixIcon"], ["Remix Icon for Figma", "https://github.com/Remix-Design/RemixIcon-Figma-Plugin"]],
    strength: "Predictable line and fill names for CSS and sprite workflows",
    modern: "You want to choose the icon once and let the app drive both motion and persistent fill.",
    workflow: {
      motion: "Toggle line and fill classes on selection. Add motion with a CSS transition.",
      web: "Install remixicon for CSS and sprites, or use the React package.",
      mobile: "Use the line and fill SVGs as separate assets in a native control.",
      figma: "Use the Remix Icon plugin to find and insert artwork.",
      assistant: "Ask for paired ri- classes and the logic that switches them on selection.",
    },
    rows: [
      ["Naming", "Keep one component name and set variant or active.", "Use the -line and -fill suffixes to identify styles."],
      ["Markup", "Set active on a component or custom element.", "Swap icon font classes or change the referenced sprite symbol."],
      ["Design handoff", "Share an icon preview URL and the state that should keep it filled.", "Hand off the precise line and fill identifiers used in the template."],
    ],
    task: "Specify a bottom navigation bar",
    advice: "Map each destination to its selected and unselected artwork. Remix Icon’s suffixes make those pairs explicit in a design spec. In Modern Icon, connect active to the route and verify that the browser’s Back button restores the right selection.",
    icons: ["home", "search", "user"], next: ["See the tab bar example", "/documentation#tabs"],
  },
  {
    slug: "feather", name: "Feather",
    sources: [["Feather SVG and JavaScript API", "https://github.com/feathericons/feather"]],
    strength: "Simple line drawings and SVG replacement in existing markup",
    modern: "You are adding persistent fill and interaction feedback to a minimal line-based interface.",
    workflow: {
      motion: "Target the inline SVG with CSS after Feather replaces the placeholder.",
      web: "Install feather-icons and use the JavaScript API to render SVGs.",
      mobile: "Pass exported paths to the SVG renderer in your mobile project.",
      figma: "Import the outline SVG and edit its stroke to match the design.",
      assistant: "Ask for data-feather markup and a call to feather.replace().",
    },
    rows: [
      ["Grid", "Drawings share a 24-unit grid with outline and filled variants.", "The line icons are built on a 24 × 24 grid."],
      ["HTML", "Use the web component for interaction or download SVG markup.", "Call feather.replace() to turn data-feather placeholders into inline SVG."],
      ["Styling", "Change color and stroke in the preview before exporting.", "Pass SVG attributes such as stroke width to the replacement function."],
    ],
    task: "Update a minimal settings page",
    advice: "Keep Feather if the existing placeholders already communicate every action. For a notification preference, test Bell and BellOff beside that set. Compare line weight at rest before deciding whether the motion adds useful feedback.",
    icons: ["bell", "belloff", "sliders"], next: ["Learn how to draw an interactive icon", "/create"],
  },
  {
    slug: "radix-icons", name: "Radix Icons",
    sources: [["Radix Icons gallery", "https://www.radix-ui.com/icons"]],
    strength: "Compact 15 × 15 artwork for small interface controls",
    modern: "You want to test how a small action responds to a press, a successful result or an error.",
    workflow: {
      motion: "Use CSS on the React icon when its parent control opens or closes.",
      web: "Import individual React components from @radix-ui/react-icons.",
      mobile: "Use the downloadable SVGs for compact controls in a native layout.",
      figma: "Open the Figma file linked from the gallery to work on the 15px grid.",
      assistant: "Request the React export by name and bind it to the control’s state.",
    },
    rows: [
      ["Drawing grid", "A 24-unit grid with controls for size and stroke.", "A 15 × 15 family intended for compact placement."],
      ["Toolbar review", "Compare the outline and fill against the same button background.", "Check the artwork at its original 15 px size beside text."],
      ["Selection criteria", "Test whether an interaction explains what changed.", "Check whether the compact geometry stays readable in the available space."],
    ],
    task: "Choose icons for a command palette",
    advice: "Place an icon beside a short command and its keyboard shortcut. Radix is a good starting point for a tight row. If copying a value needs confirmation, try Modern Icon’s Copy and Check. Pair the change with a status message for keyboard and screen reader users.",
    icons: ["copy", "check", "search"], next: ["Build accessible icon buttons", "/guides/accessible-icon-buttons"],
  },
  {
    slug: "iconify", name: "Iconify",
    sources: [["Iconify collections and licenses", "https://iconify.design/"], ["Iconify web component", "https://iconify.design/docs/iconify-icon/"], ["Iconify for Figma", "https://github.com/iconify/iconify-figma"]],
    strength: "Finding symbols across multiple icon families through one framework",
    modern: "You want a single visual system with interaction previews and a local MCP catalog for your assistant.",
    workflow: {
      motion: "Choose an animated SVG from a set that provides one, or animate the component.",
      web: "Use the web component or framework packages with icons from multiple sets.",
      mobile: "Bundle the selected collection’s SVG data for your target renderer.",
      figma: "Use the Iconify plugin to browse multiple collections inside Figma.",
      assistant: "Include the collection prefix and icon name to identify the exact artwork.",
    },
    rows: [
      ["Scope", "One family with shared rules for strokes, fills and motion.", "A framework that makes many independently designed icon sets available."],
      ["Discovery", "Search the gallery or ask an MCP client for a matching icon and integration code.", "Use collection names and icon identifiers to choose from different sets."],
      ["Licensing", "Original artwork and code are MIT licensed. Brand marks remain with their owners.", "Check each collection’s license independently of the framework license."],
    ],
    task: "Choose an icon source for a design system",
    advice: "Use Iconify when a product must combine several existing collections. Record each source and license in your design tokens. For a single family, ask Modern Icon MCP for a bookmark toggle and compare the returned example with the gallery’s selected state.",
    icons: ["bookmark", "layers", "code"], next: ["Connect an assistant to MCP", "/mcp"],
  },
];

export const comparisonSlug = (slug: string) => `modern-icon-vs-${slug}`;
export const comparisonPath = (slug: string) => `/compare/${comparisonSlug(slug)}`;
