# Modern Icon for React Native and Expo

Experimental alpha with animated icons. The package includes the full catalog. Test on your target devices before shipping.

## Expo

```sh
npx expo install react-native-svg
npm install modern-icon-native@alpha
```

## Bare React Native

Install a compatible version of react-native-svg 15 or later, then install `modern-icon-native@alpha`. Install the iOS pods if applicable and rebuild your app.

## Example

```tsx
import { useState } from "react";
import { Heart } from "modern-icon-native";

export function LikeButton() {
  const [liked, setLiked] = useState(false);
  return (
    <Heart
      size={28}
      color="#da3460"
      active={liked}
      accessibilityLabel="Like"
      hitSlop={10}
      onPress={() => setLiked(value => !value)}
    />
  );
}
```

Pass `onPress` to play the tap animation. Your app controls `active` independently. An active outline stays filled until you clear it. Use `variant="filled"` for a permanent fill. Without a handler the icon is decorative.

Set `size`, `strokeWidth` and `color` to match your interface. The component follows the device’s reduced motion preference by default.

## License

[MIT](LICENSE) © 2026 Shubh Singh. See [third-party marks](THIRD-PARTY-MARKS.md) for trademark information.

## Request feedback

Use disabled with onPress to block repeated taps. While saving, show ActivityIndicator in the parent. Update active on confirmation and announce errors with a retry action. This renderer has no status prop.

[Changelog](https://icon.whimsaas.online/changelog#react-native)

<!-- latest-release -->
## Changes in 0.3.0-alpha.7

### Published 2026-12-24 · 17 refined icons

- Film fills first, then scrolls its dividers upward while the frame stays still.
- Shuffle’s arrows now align. Recycle has curved turns, Motorcycle has a clearer silhouette and Slack uses a larger mark.
- Planet, CloudLightning, Store, PieChart and Student have clearer filled shapes. CloudSnow, SunDim and Divide use solid dots.
- FolderOpen, UserCog, Handshake and Vibrate are easier to read at small sizes.
