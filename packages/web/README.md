# Modern Icon for JavaScript

Install with `npm install modern-icon`. Import once in the browser entry.

```js
import "modern-icon";
```

This registers the full catalog. For a smaller app bundle, register only the icons you use:

```js
import "modern-icon/icons/heart";
import "modern-icon/icons/bell";
```

## Like button

`state` controls motion. Your app controls selection. On outline icons, `active=true` keeps the icon filled and `active=false` keeps it outlined throughout hover, press, click and idle. The filled variant stays filled either way.

Omit `state` for automatic motion. The example works with any icon. The first click selects it and the second clears it.

```html
<button id="like" type="button" aria-pressed="false">
  <modern-icon name="heart" active="false"></modern-icon>
  Like
</button>

<script type="module">
  import "modern-icon/icons/heart";

  const button = document.querySelector("#like");
  const heart = button.querySelector("modern-icon");
  button.addEventListener("click", () => {
    const liked = button.getAttribute("aria-pressed") !== "true";
    button.setAttribute("aria-pressed", String(liked));
    heart.setAttribute("active", String(liked));
  });
</script>
```

For plain HTML without a bundler, serve dist/web.js and load it with a module script. The element uses the closest button or link for pointer and keyboard animation. Use lowercase names and set size, color, stroke-width, variant, delay or state as attributes. Motion styles are included.

## License

[MIT](LICENSE) © 2026 Shubh Singh. [Brand marks](THIRD-PARTY-MARKS.md) belong to their respective owners and are included for identification only.

## Interaction and request feedback (0.3.0)

Leave `state` unset for automatic motion. The icon rests at idle, responds to hover on pointers and press on contact, then plays click motion on activation. Touch skips hover. Keep selection in `active` independently of the animation.

```html
<modern-icon name="bookmark" status="loading"></modern-icon>
```

Your app starts the request and supplies the result. Set `status` to `loading` while waiting for a response. A spinner replaces the icon. Use `success` after confirmation or `error` on failure. Remove the `status` attribute to restore the normal appearance. Customize the result colors with `--mi-success` and `--mi-error`.

Use `disabled` to dim the icon and suppress interaction feedback. Disable the parent button while pending to prevent duplicate submissions. Announce the outcome in a live region and offer a retry on failure.

[Request example](https://icon.whimsaas.online/documentation#states) · [Changelog](https://icon.whimsaas.online/changelog#javascript)

<!-- latest-release -->
## Changes in 0.5.1

### Published 2026-12-24 · 17 refined icons

- Film fills first, then scrolls its dividers upward while the frame stays still.
- Shuffle’s arrows now align. Recycle has curved turns, Motorcycle has a clearer silhouette and Slack uses a larger mark.
- Planet, CloudLightning, Store, PieChart and Student have clearer filled shapes. CloudSnow, SunDim and Divide use solid dots.
- FolderOpen, UserCog, Handshake and Vibrate are easier to read at small sizes.
