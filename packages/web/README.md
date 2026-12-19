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

`state` controls motion. `active` controls whether an outline icon stays filled. Your app owns the selection. A click alone never saves it.

In 0.2.0, automatic motion can overwrite the fill. This example controls `state` explicitly, so the Heart stays selected when motion returns to `idle`.

```html
<button id="like" type="button" aria-pressed="false">
  <modern-icon name="heart" state="idle" active="false"></modern-icon>
  Like
</button>

<script type="module">
  import "modern-icon/icons/heart";

  const button = document.querySelector("#like");
  const heart = button.querySelector("modern-icon");
  let timer;
  button.addEventListener("click", () => {
    const liked = button.getAttribute("aria-pressed") !== "true";
    button.setAttribute("aria-pressed", String(liked));
    heart.setAttribute("active", String(liked));
    heart.setAttribute("state", "click");
    clearTimeout(timer);
    timer = setTimeout(() => heart.setAttribute("state", "idle"), 650);
  });
</script>
```

For plain HTML without a bundler, serve dist/web.js and load it with a module script. The element uses the closest button or link for pointer and keyboard animation. Use lowercase names and set size, color, stroke-width, variant, delay or state as attributes. Motion styles are included.

## License

[MIT](LICENSE) © 2026 Shubh Singh. [Brand marks](THIRD-PARTY-MARKS.md) belong to their respective owners and are included for identification only.
