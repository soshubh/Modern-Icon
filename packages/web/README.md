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

```html
<button aria-label="Favorite">
  <modern-icon name="heart" variant="filled" size="24"></modern-icon>
</button>
```

For plain HTML without a bundler, serve dist/web.js and load it with a module script. The element uses the closest button or link for pointer and keyboard animation. Use lowercase names and set size, color, stroke-width, variant, delay or state as attributes. Motion styles are included.

Set `active="true"` to keep an outline icon filled and `active="false"` to clear it.

## License

[MIT](LICENSE) © 2026 Shubh Singh. [Brand marks](THIRD-PARTY-MARKS.md) belong to their respective owners and are included for identification only.
