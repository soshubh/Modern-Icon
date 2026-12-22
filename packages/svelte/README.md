# Modern Icon for Svelte 5 and SvelteKit

Install with `npm install modern-icon-svelte`.

## Like button

`state` controls motion. Your app controls selection. On outline icons, `active=true` keeps the icon filled and `active=false` keeps it outlined throughout hover, press, click and idle. The filled variant stays filled either way.

Omit `state` for automatic motion. The example works with any icon. The first click selects it and the second clears it.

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

## Interaction and request feedback (0.3.0)

Leave `state` unset for automatic motion. The icon rests at idle, responds to hover on pointers and press on contact, then plays click motion on activation. Touch skips hover. Keep selection in `active` independently of the animation.

```svelte
<Bookmark active={saved} {status} {disabled} />
```

Your app starts the request and supplies the result. Set `status` to `loading` while waiting for a response. A spinner replaces the icon. Use `success` after confirmation or `error` on failure. Set `status` to `undefined` to restore the normal appearance. Customize the result colors with `--mi-success` and `--mi-error`.

Use `disabled` to dim the icon and suppress interaction feedback. Disable the parent button while pending to prevent duplicate submissions. Announce the outcome in a live region and offer a retry on failure.

[Request example](https://icon.whimsaas.online/documentation#states) · [Changelog](https://icon.whimsaas.online/changelog#svelte)

<!-- latest-release -->
## Changes in 0.4.1

### Patch Changes

- 73c2dda: Give selected icons a shared rebound, distinct bloom, sweep and directional fill timing, and staggered reveals for multi-part icons. Respect reduced motion for inset marks. Reverse the sequence on deselection, skip touch hover, and refine the geometry and motion of Home, Search, Bookmark, Chat, Folder, Play and Copy.
