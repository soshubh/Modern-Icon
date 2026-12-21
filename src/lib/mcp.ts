export const mcpLaunch = { command: "npx", args: ["-y", "modern-icon-mcp"] };
export const codexSetup = ["codex mcp add modern-icon --", mcpLaunch.command, ...mcpLaunch.args].join(" ");

export const mcpTools = {
  search_icons: "Find icons by name, keyword or phrase, with typo tolerance.",
  list_icons: "Browse the catalog in pages using offset and limit.",
  get_icon: "Look up an exact icon name or slug, its keywords and variants.",
  get_svg: "Generate a static SVG with a custom size, hex color, stroke width and variant.",
  get_installation: "Get a platform’s package, installation instructions and guide link.",
  get_code: "Get a platform-specific import and usage example for an exact icon.",
  get_documentation: "Read a guide section by topic or list the available topics.",
};

export const mcpPlatforms = [
  "react", "vue", "svelte", "javascript", "react-native", "swiftui", "android-compose", "flutter",
] as const;
