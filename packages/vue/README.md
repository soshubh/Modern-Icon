# Modern Icon for Vue 3 and Nuxt

Install with `npm install modern-icon-vue`.

## Like button

`state` controls motion. `active` controls whether an outline icon stays filled. Your app owns the selection. A click alone never saves it.

In 0.2.0, automatic motion can overwrite the fill. This example controls `state` explicitly, so the Heart stays selected when motion returns to `idle`.

```vue
<script setup>
import { ref, onUnmounted } from "vue";
import { Heart } from "modern-icon-vue";

const liked = ref(false);
const motion = ref("idle");
let timer;
function toggleLike() {
  liked.value = !liked.value;
  motion.value = "click";
  clearTimeout(timer);
  timer = setTimeout(() => { motion.value = "idle"; }, 650);
}
onUnmounted(() => clearTimeout(timer));
</script>

<template>
  <button type="button" :aria-pressed="liked" @click="toggleLike">
    <Heart :state="motion" :active="liked" /> Like
  </button>
</template>
```

The components register the bundled web component in the browser. No plugin or CSS import is required. The server renders a placeholder element and the browser draws the SVG. Set size, color, strokeWidth, variant, delay or state. Omit state for pointer and keyboard animation inside a button.

## License

[MIT](LICENSE) © 2026 Shubh Singh. [Brand marks](THIRD-PARTY-MARKS.md) belong to their respective owners and are included for identification only.
