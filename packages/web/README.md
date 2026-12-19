# Modern Icon for JavaScript

Install with `npm install modern-icon`. Import once in the browser entry.

```js
import "modern-icon";
```

```html
<button aria-label="Favorite">
  <modern-icon name="heart" variant="filled" size="24"></modern-icon>
</button>
```

For plain HTML without a bundler, serve dist/web.js and load it with a module script. The element uses the closest button or link for pointer and keyboard animation. Use lowercase names and set size, color, stroke-width, variant, delay or state as attributes. Motion styles are included.
