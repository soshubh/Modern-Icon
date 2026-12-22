import type { IconState } from "./icon-model.js";

export function createInteraction(update: (state: IconState) => void, clickMs = 900) {
  let current: IconState = "idle";
  let hovered = false;
  let timer: ReturnType<typeof setTimeout> | undefined;

  function clear() {
    clearTimeout(timer);
    timer = undefined;
  }

  function setState(state: IconState) {
    clear();
    current = state;
    update(state);
  }

  function release() {
    setState(hovered ? "hover" : "idle");
  }

  function trigger() {
    setState("click");
    timer = setTimeout(release, clickMs);
  }

  const activation = (key: string) => key === "Enter" || key === " ";
  const handlers = {
    onPointerEnter(event?: { pointerType: string }) {
      if (event?.pointerType === "touch") return;
      hovered = true;
      if (current === "idle") setState("hover");
    },
    onPointerLeave() {
      hovered = false;
      if (current !== "click") setState("idle");
    },
    onPointerDown(event: { button: number }) {
      if (event.button === 0) setState("press");
    },
    onPointerUp() {
      if (current === "press") trigger();
    },
    onPointerCancel: release,
    onKeyDown(event: { key: string; repeat: boolean }) {
      if (activation(event.key) && !event.repeat) setState("press");
    },
    onKeyUp(event: { key: string }) {
      if (activation(event.key) && current === "press") trigger();
    },
    onBlur() {
      if (current === "press") release();
    },
  };

  return { setState, handlers, trigger, clear };
}
