# Modern Icon for Vue 3 and Nuxt

Install with `npm install modern-icon-vue`.

## Like button

`state` controls motion. Your app controls selection. On outline icons, `active=true` keeps the icon filled and `active=false` keeps it outlined throughout hover, press, click and idle. The filled variant stays filled either way.

With 0.2.1 or later, omit `state` for automatic motion. The example works with any icon. The first click selects it and the second clears it.

```vue
<script setup>
import { ref } from "vue";
import { Heart } from "modern-icon-vue";

const liked = ref(false);
function toggleLike() {
  liked.value = !liked.value;
}
</script>

<template>
  <button type="button" :aria-pressed="liked" @click="toggleLike">
    <Heart :active="liked" /> Like
  </button>
</template>
```

The components register the bundled web component in the browser. No plugin or CSS import is required. The server renders a placeholder element and the browser draws the SVG. Set size, color, strokeWidth, variant, delay or state. Omit state for pointer and keyboard animation inside a button.

## License

[MIT](LICENSE) © 2026 Shubh Singh. [Brand marks](THIRD-PARTY-MARKS.md) belong to their respective owners and are included for identification only.
