# Modern Icon for Svelte 5 and SvelteKit

Install with `npm install modern-icon-svelte`.

## Like button

`state` controls motion. Your app controls selection. On outline icons, `active=true` keeps the icon filled and `active=false` keeps it outlined throughout hover, press, click and idle. The filled variant stays filled either way.

With 0.2.1 or later, omit `state` for automatic motion. The example works with any icon. The first click selects it and the second clears it.

```svelte
<script>
  import { Heart } from "modern-icon-svelte";

  let liked = $state(false);
  function toggleLike() {
    liked = !liked;
  }
</script>

<button type="button" aria-pressed={liked} onclick={toggleLike}>
  <Heart active={liked} /> Like
</button>
```

Use a Svelte-aware build such as SvelteKit or the Svelte plugin for Vite. The components register the bundled web component in the browser. No CSS import is required. The server renders a placeholder element and the browser draws the SVG. Set size, color, strokeWidth, variant, delay or state. Omit state for pointer and keyboard animation inside a button.

## License

[MIT](LICENSE) © 2026 Shubh Singh. [Brand marks](THIRD-PARTY-MARKS.md) belong to their respective owners and are included for identification only.
