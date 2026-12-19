# Modern Icon for Svelte 5 and SvelteKit

Install with `npm install modern-icon-svelte`.

```svelte
<script>
  import { Heart } from "modern-icon-svelte";
</script>

<button aria-label="Favorite"><Heart size={24} variant="filled" /></button>
```

Use a Svelte-aware build such as SvelteKit or the Svelte plugin for Vite. The components register the bundled web component in the browser. No CSS import is required. The server renders a placeholder element and the browser draws the SVG. Set size, color, strokeWidth, variant, delay or state. Omit state for pointer and keyboard animation inside a button.

Set `active` on selected icons to keep the outline filled, for example `<Heart active={isFavorite} />`.

## License

[MIT](LICENSE) © 2026 Shubh Singh. [Brand marks](THIRD-PARTY-MARKS.md) belong to their respective owners and are included for identification only.
