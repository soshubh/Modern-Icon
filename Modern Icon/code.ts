import { ICONS } from "../src/lib/icons.ts";
import { buildSvg } from "../src/lib/svg.ts";

figma.showUI(__html__, { width: 400, height: 640, themeColors: true });
const storageKey = "modern-icon-preferences";
const catalog = new Map(ICONS.map(icon => [icon.slug, icon]));
type Request = { slug: string; size: number; strokeWidth: number; color: string; variant: "outline" | "filled" };

function destination(start?: BaseNode): SlideNode | FrameNode | undefined {
  let current = start;
  while (current) {
    if (figma.editorType === "slides" && current.type === "SLIDE") return current;
    if (figma.editorType === "buzz" && current.type === "FRAME" && current.parent?.type === "PAGE") return current;
    current = current.parent ?? undefined;
  }
  if (figma.editorType === "slides") return figma.currentPage.focusedSlide ?? undefined;
}

function insert(request: Request, drop?: DropEvent) {
  const { slug, size, strokeWidth, color, variant } = request;
  const icon = catalog.get(slug);
  if (!icon || !Number.isInteger(size) || size < 12 || size > 256 ||
      !Number.isFinite(strokeWidth) || strokeWidth < 1 || strokeWidth > 2.5 ||
      !/^#[a-f0-9]{6}$/i.test(color) || !["outline", "filled"].includes(variant)) return;
  let node: FrameNode | undefined;
  try {
    const container = destination(drop?.node ?? figma.currentPage.selection[0]);
    if (!container && (figma.editorType === "buzz" || figma.editorType === "slides")) {
      figma.notify(figma.editorType === "slides" ? "Select a slide first" : "Select a Buzz frame first");
      return;
    }
    node = figma.createNodeFromSvg(buildSvg(icon, { size, strokeWidth, color, variant }));
    node.name = icon.name + " / " + variant;
    if (container) container.appendChild(node);
    const center = container ? { x: container.width / 2, y: container.height / 2 } : { ...figma.viewport.center };
    if (drop) {
      center.x = drop.absoluteX - (container?.absoluteTransform[0][2] ?? 0);
      center.y = drop.absoluteY - (container?.absoluteTransform[1][2] ?? 0);
    }
    node.x = Math.round(center.x - node.width / 2);
    node.y = Math.round(center.y - node.height / 2);
    figma.currentPage.selection = [node];
    figma.ui.postMessage({ type: "inserted", slug });
  } catch (error) {
    if (node && !node.removed) node.remove();
    console.error(error);
    figma.notify("Could not insert this icon here. Try copying the SVG.");
  }
}

figma.ui.onmessage = async message => {
  try {
    if (message.type === "insert") insert(message.icon);
    if (message.type === "save") await figma.clientStorage.setAsync(storageKey, message.preferences);
    if (message.type === "ready") figma.ui.postMessage({ type: "load", preferences: await figma.clientStorage.getAsync(storageKey) });
  } catch {
    figma.notify("Could not access saved preferences.");
  }
};
figma.on("drop", event => {
  if (event.dropMetadata?.type !== "modern-icon") return true;
  insert(event.dropMetadata.icon, event);
  return false;
});
