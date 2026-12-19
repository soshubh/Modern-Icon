# Modern Icon

Animated SVG icons for web frameworks and plain HTML, with native components for React 18 and 19. Each icon has outline and filled variants. The package also includes static SVGs for use without React.

## Install

```sh
npm install modern-icon-react
```

## Web component

For Vue, Svelte, Angular and other browser frameworks, import this module once in your browser entry. It registers the custom element and includes all motion styles. React is optional.

```js
import "modern-icon-react/web";
```

```html
<button type="button" aria-label="Favorite">
  <modern-icon name="heart" variant="filled" size="24" stroke-width="1.25"></modern-icon>
</button>
```

Use lowercase icon names. The element follows its nearest button or link, including key presses. Set the state attribute for controlled animations. Register in browser code when server rendering. For Angular, enable CUSTOM_ELEMENTS_SCHEMA in the consumer. For Vue, mark modern-icon as a custom element in the template compiler.

For plain HTML, copy dist/web.js to your site as modern-icon.js and load it with `<script type="module" src="/modern-icon.js"></script>`.

## React

Import the stylesheet once in your app entry point or Next.js root layout. Without it, icons render without motion.

```tsx
import "modern-icon-react/styles.css";
import { Heart } from "modern-icon-react";

export function FavoriteButton() {
  return (
    <button type="button" aria-label="Add to favorites">
      <Heart size={24} variant="filled" color="crimson" />
    </button>
  );
}
```

Icons respond to pointer interactions by default. For a larger hit area and keyboard animation, attach the handlers to a native button. In Next.js, use a client component for the hook.

```tsx
"use client";

import { Bell, useIconState } from "modern-icon-react";

export function Notifications({ onOpen }: { onOpen: () => void }) {
  const { state, handlers } = useIconState();
  return (
    <button type="button" {...handlers} onClick={onOpen}>
      <Bell state={state} /> Notifications
    </button>
  );
}
```

## API

| Prop | Default | Options |
| --- | --- | --- |
| size | 24 | Width and height in pixels |
| variant | outline | outline, filled |
| strokeWidth | 1.25 | Number in a 24-unit viewBox |
| color | inherited | Any CSS color |
| state | automatic | idle, hover, press, click |
| active | omitted | true fills the outline with an animated liquid, false drains it. Use for selected tabs and toggles |
| title | omitted | Accessible SVG title |

SVG props and refs pass through. Decorative icons are hidden from assistive technology by default. Give standalone meaningful icons a title or aria-label. The stylesheet respects reduced motion preferences.

## Icons

Heart, Star, Bell, Home, Search, Settings, Bookmark, Trash, Send, Lock, User, Mail, Camera, Cloud, Sun, Download.

Use named imports or import a single module directly.

```tsx
import { Heart } from "modern-icon-react/icons/heart";
import type { IconProps, IconState, Variant } from "modern-icon-react";
```

## Static SVGs

In a project with an SVG asset loader, import the file as a URL. React is optional for this use.

```js
import heartUrl from "modern-icon-react/svg/filled/heart.svg";
```

You can also copy files from `node_modules/modern-icon-react/dist/svg/outline/` or `filled/` into your public assets. Inline SVG markup inherits text color. SVGs loaded with an image tag use their own color.

## License

[MIT](LICENSE) © 2026 Shubh Singh. [Brand marks](THIRD-PARTY-MARKS.md) belong to their respective owners and are included for identification only.
