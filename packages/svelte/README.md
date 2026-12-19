# Modern Icon for Svelte 5 and SvelteKit

Install with `npm install modern-icon-svelte`.

## Like button

`state` controls motion. `active` controls whether an outline icon stays filled. Your app owns the selection. A click alone never saves it.

In 0.2.0, automatic motion can overwrite the fill. This example controls `state` explicitly, so the Heart stays selected when motion returns to `idle`.

```svelte
<script>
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
</button>
```

Use a Svelte-aware build such as SvelteKit or the Svelte plugin for Vite. The components register the bundled web component in the browser. No CSS import is required. The server renders a placeholder element and the browser draws the SVG. Set size, color, strokeWidth, variant, delay or state. Omit state for pointer and keyboard animation inside a button.

## License

[MIT](LICENSE) © 2026 Shubh Singh. [Brand marks](THIRD-PARTY-MARKS.md) belong to their respective owners and are included for identification only.
