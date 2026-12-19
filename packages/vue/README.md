# Modern Icon for Vue 3 and Nuxt

Install with `npm install modern-icon-vue`.

```vue
<script setup>
import { Heart } from "modern-icon-vue";
</script>

<template>
  <button aria-label="Favorite"><Heart :size="24" variant="filled" /></button>
</template>
```

The components register the bundled web component in the browser. No plugin or CSS import is required. The server renders a placeholder element and the browser draws the SVG. Set size, color, strokeWidth, variant, delay or state. Omit state for pointer and keyboard animation inside a button.

Set `active` on selected icons to keep the outline filled. For example, `<Heart :active="isFavorite" />`.

## License

[MIT](LICENSE) © 2026 Shubh Singh. [Brand marks](THIRD-PARTY-MARKS.md) belong to their respective owners and are included for identification only.
