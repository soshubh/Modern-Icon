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

## Like button

`state` controls motion. Your app controls selection. On outline icons, `active=true` keeps the icon filled and `active=false` keeps it outlined throughout hover, press, click and idle. The filled variant stays filled either way.

Bind `active` and `aria-pressed` to the same value. The first click selects the icon and the second clears it.

```jsx
"use client";
import { useState } from "react";
import "modern-icon-react/styles.css";
import { Heart, useIconState } from "modern-icon-react";

export function LikeButton() {
  const [liked, setLiked] = useState(false);
  const { state, handlers } = useIconState();
  return (
    <button type="button" {...handlers} aria-pressed={liked}
      onClick={() => setLiked(value => !value)}>
      <Heart state={state} active={liked} /> Like
    </button>
  );
}
```

If saving fails, restore the previous value. React briefly fills an outline on click when you omit `active`. Pass `active={false}` for actions like Share that should stay outlined.

## Tab bar

Pass the current pathname from your router to the tab bar. Both links read the same value, so navigating to Saved clears Home. Back and Forward follow the same rule.

```jsx
import { Home, Bookmark } from "modern-icon-react";

export function TabBar({ currentPath }) {
  return (
    <nav aria-label="Main">
      <a href="/" aria-current={currentPath === "/" ? "page" : undefined}>
        <Home active={currentPath === "/"} /> Home
      </a>
      <a href="/saved" aria-current={currentPath === "/saved" ? "page" : undefined}>
        <Bookmark active={currentPath === "/saved"} /> Saved
      </a>
    </nav>
  );
}
```

## Button motion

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

## Interaction and request feedback (0.3.0)

Leave `state` unset for automatic motion. The icon rests at idle, responds to hover on pointers and press on contact, then plays click motion on activation. Touch skips hover. Keep selection in `active` independently of the animation.

```tsx
<Bookmark active={saved} status={status} disabled={disabled} />
```

Your app starts the request and supplies the result. Set `status` to `loading` while waiting for a response. A spinner replaces the icon. Use `success` after confirmation or `error` on failure. Set `status` to `undefined` to restore the normal appearance. Customize the result colors with `--mi-success` and `--mi-error`.

Use `disabled` to dim the icon and suppress interaction feedback. Disable the parent button while pending to prevent duplicate submissions. Announce the outcome in a live region and offer a retry on failure.

[Request example](https://icon.whimsaas.online/documentation#states) · [Changelog](https://icon.whimsaas.online/changelog#react)

<!-- latest-release -->
## Changes in 0.5.1

### Published 2026-12-24 · 17 refined icons

- Film fills first, then scrolls its dividers upward while the frame stays still.
- Shuffle’s arrows now align. Recycle has curved turns, Motorcycle has a clearer silhouette and Slack uses a larger mark.
- Planet, CloudLightning, Store, PieChart and Student have clearer filled shapes. CloudSnow, SunDim and Divide use solid dots.
- FolderOpen, UserCog, Handshake and Vibrate are easier to read at small sizes.
