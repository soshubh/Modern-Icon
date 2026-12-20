import { DEFAULT_STROKE, bareStyle, fillShapes, hasKnock, isKnock, liquidShape, motionStyle, shapeAttributes, type IconDef, type Motion, type Variant } from "./icon-model.ts";
import { createInteraction } from "./interaction.ts";
import css from "../components/motion.css";

const catalog = new Map<string, IconDef>();
let definitionScheduled = false;

export function registerIcons(icons: readonly IconDef[]) {
  for (const icon of icons) catalog.set(icon.slug, icon);
  if (definitionScheduled) return;
  definitionScheduled = true;
  queueMicrotask(defineElement);
}

export function registerIcon(icon: IconDef) {
  registerIcons([icon]);
}

function svgNode(tag: string, attrs: Record<string, string | number> = {}) {
  const node = document.createElementNS("http://www.w3.org/2000/svg", tag);
  for (const [key, value] of Object.entries(attrs)) {
    node.setAttribute(key === "strokeWidth" ? "stroke-width" : key, String(value));
  }
  return node;
}

function group(motion?: Motion) {
  const node = svgNode("g", { class: "mi-part" });
  const { transformOrigin, ...vars } = motionStyle(motion);
  node.style.transformOrigin = transformOrigin;
  for (const [key, value] of Object.entries(vars)) node.style.setProperty(key, value);
  return node;
}

function activeValue(value: string | null) {
  return value === null ? undefined : String(value !== "false");
}

function flag(value: string | null) {
  return value !== null && value !== "false";
}

function numeric(value: string | null, fallback: number) {
  const n = Number(value);
  return Number.isFinite(n) && n > 0 ? n : fallback;
}

function defineElement() {
  if (typeof customElements === "undefined" || customElements.get("modern-icon")) return;
  customElements.define("modern-icon", class extends HTMLElement {
    static observedAttributes = ["name", "variant", "size", "stroke-width", "color", "delay", "state", "active", "disabled", "status"];
    private root = this.attachShadow({ mode: "open" });
    private events?: AbortController;
    private interaction?: ReturnType<typeof createInteraction>;
    private svg?: SVGElement;

    connectedCallback() {
      this.render();
    }

    disconnectedCallback() {
      this.events?.abort();
      this.interaction?.clear();
    }

    attributeChangedCallback(name: string, previous: string | null, value: string | null) {
      if (!this.isConnected || previous === value) return;
      if ((name === "disabled" || name === "status") && this.svg) {
        this.applyStatus(this.svg);
      } else if (name === "state" && this.svg && previous && value) {
        this.svg.dataset.s = this.blocked() ? "idle" : value;
      } else if (name === "active" && this.svg && previous !== null && value !== null) {
        this.svg.dataset.active = activeValue(value);
      } else {
        this.render();
      }
    }

    private blocked() {
      return flag(this.getAttribute("disabled")) || this.getAttribute("status") === "loading";
    }

    private applyStatus(svg: SVGElement) {
      const status = this.getAttribute("status");
      if (status === "loading" || status === "success" || status === "error") svg.dataset.status = status;
      else delete svg.dataset.status;
      if (flag(this.getAttribute("disabled"))) svg.dataset.disabled = "true";
      else delete svg.dataset.disabled;
      if (status === "loading") svg.setAttribute("aria-busy", "true");
      else svg.removeAttribute("aria-busy");
      if (this.blocked()) svg.dataset.s = "idle";
    }

    private render() {
      this.disconnectedCallback();
      this.root.replaceChildren();
      const icon = catalog.get(this.getAttribute("name") ?? "");
      if (!icon) return;

      const style = document.createElement("style");
      style.textContent = ":host{display:inline-flex;vertical-align:middle;flex-shrink:0}" + css;
      const variant: Variant = this.getAttribute("variant") === "filled" ? "filled" : "outline";
      const size = numeric(this.getAttribute("size"), 24);
      const sw = numeric(this.getAttribute("stroke-width"), DEFAULT_STROKE);
      const svg = svgNode("svg", {
        class: "mi", viewBox: "0 0 24 24", width: size, height: size, fill: "none",
        stroke: "currentColor", strokeWidth: sw, "stroke-linecap": "round", "stroke-linejoin": "round",
        overflow: "visible", "aria-hidden": "true", "data-s": this.getAttribute("state") || "idle",
      });
      this.svg = svg;
      svg.style.color = this.getAttribute("color") ?? "";
      svg.style.setProperty("--d", this.getAttribute("delay") ?? "0ms");
      const active = activeValue(this.getAttribute("active"));
      if (active) svg.dataset.active = active;

      const body = group(icon.root);
      const content = svgNode("g");
      body.append(content);
      const mask = svgNode("mask", { id: "cut", maskUnits: "userSpaceOnUse", x: -4, y: -4, width: 32, height: 32 });
      const liquid = variant === "outline" && active !== undefined;
      const knocks = hasKnock(icon) && (variant === "filled" || liquid);
      if (knocks) {
        const defs = svgNode("defs");
        mask.append(svgNode("rect", { x: -4, y: -4, width: 32, height: 32, fill: "white", stroke: "none" }));
        defs.append(mask);
        svg.append(defs);
        if (variant === "filled") content.setAttribute("mask", "url(#cut)");
      }
      for (const part of icon.parts) {
        const layer = group(part);
        if (part.fx) layer.classList.add("mi-fx");
        const cut = knocks && part.shapes.some(isKnock) ? group(part) : null;
        for (const shape of part.shapes) {
          const attrs = shapeAttributes(shape, variant, sw);
          if (attrs) {
            const node = svgNode(shape.tag, attrs);
            if (variant === "outline" && isKnock(shape)) {
              node.classList.add("mi-detail");
              const bare = bareStyle(shape);
              if (bare) {
                node.classList.add("mi-bare");
                for (const [key, value] of Object.entries(bare)) node.style.setProperty(key, value);
              }
            }
            layer.append(node);
          }
          const hole = cut && shapeAttributes(shape, "mask", sw);
          if (hole) cut.append(svgNode(shape.tag, hole));
        }
        if (cut) mask.append(cut);
        content.append(layer);
      }
      if (liquid) {
        const fill = liquidShape(icon.fill);
        const fills = svgNode("g", { stroke: "none" });
        if (knocks) fills.setAttribute("mask", "url(#cut)");
        for (const part of icon.parts) {
          const shapes = fillShapes(part);
          if (!shapes.length) continue;
          const layer = group(part);
          const clip = svgNode("clipPath", { id: `fill-${part.id}` });
          for (const shape of shapes) clip.append(svgNode(shape.tag, shape.attrs));
          const clipped = svgNode("g", { "clip-path": `url(#fill-${part.id})` });
          const skew = svgNode("g", fill.skew ? { transform: "skewX(-12)" } : {});
          const level = svgNode(fill.tag, { ...fill.attrs, class: "mi-liquid", fill: "currentColor" });
          for (const [key, value] of Object.entries(fill.style)) {
            level.style.setProperty(key.startsWith("--") ? key : key.replace(/[A-Z]/g, c => "-" + c.toLowerCase()), value);
          }
          skew.append(level);
          clipped.append(skew);
          layer.append(clip, clipped);
          fills.append(layer);
        }
        body.append(fills);
      }
      const spinner = svgNode("g", { class: "mi-spinner" });
      spinner.append(
        svgNode("circle", { cx: 12, cy: 12, r: 8, opacity: 0.2 }),
        svgNode("circle", { cx: 12, cy: 12, r: 8, "stroke-dasharray": "14 37" }),
      );
      svg.append(body, spinner);
      this.applyStatus(svg);
      this.root.append(style, svg);
      if (this.getAttribute("state")) return;

      this.events = new AbortController();
      const options = { signal: this.events.signal };
      const target = this.closest("button,a[href],[role=button]") ?? this;
      this.interaction = createInteraction(state => {
        svg.dataset.s = this.blocked() ? "idle" : state;
      }, icon.clickMs);
      const h = this.interaction.handlers;
      target.addEventListener("pointerenter", h.onPointerEnter, options);
      target.addEventListener("pointerleave", h.onPointerLeave, options);
      target.addEventListener("pointerdown", event => h.onPointerDown(event as PointerEvent), options);
      target.addEventListener("pointerup", h.onPointerUp, options);
      target.addEventListener("pointercancel", h.onPointerCancel, options);
      target.addEventListener("keydown", event => h.onKeyDown(event as KeyboardEvent), options);
      target.addEventListener("keyup", event => h.onKeyUp(event as KeyboardEvent), options);
      target.addEventListener("blur", h.onBlur, options);
    }
  });
}
