export const mcpLaunch = { command: "npx", args: ["-y", "modern-icon-mcp"] };
export const codexSetup = ["codex mcp add modern-icon --", mcpLaunch.command, ...mcpLaunch.args].join(" ");

export const mcpTools = {
  search_icons: "Find icons by name, keyword or phrase, with typo tolerance.",
  list_icons: "Browse the catalog in pages using offset and limit.",
  get_icon: "Look up an exact icon name or slug, its keywords and variants.",
  get_catalog_code: "Get interactive code for every icon on one platform in pages of up to 20. Pass nextOffset as offset until it is null.",
  get_interactive_code: "Get an animated toggle with active selection and installation steps for any catalog icon and platform. Prefer this for interactive controls.",
  get_animation: "Inspect original web motion, part geometry, click keyframes and fill settings for an icon.",
  get_animated_svg: "Generate a script-free outline SVG preview. Plays on load and replays on inline press release. Use get_interactive_code for persistent fills.",
  get_svg: "Generate a static SVG with a custom size, hex color, stroke width and variant.",
  get_installation: "Get a platform’s package, installation instructions and guide link.",
  get_code: "Get a platform-specific import and usage example for an exact icon. For controls use get_interactive_code.",
  get_documentation: "Read a guide section by topic or list the available topics.",
};

export const mcpPlatforms = [
  "react", "vue", "svelte", "javascript", "react-native", "swiftui", "android-compose", "flutter",
] as const;
