# Modern Icon for Flutter

Animated icons for Flutter apps. This alpha includes the full catalog.

## Install

In your Flutter app directory, run `flutter pub add modern_icon:0.3.0-alpha.5`.
To try the source locally, copy this directory to `vendor/modern_icon` and add the following to pubspec.yaml, then run `flutter pub get`.

```yaml
dependencies:
  modern_icon:
    path: vendor/modern_icon
```

## Use

```dart
import 'package:flutter/widgets.dart';
import 'package:modern_icon/modern_icon.dart';

class LikeButton extends StatefulWidget {
  const LikeButton({super.key});

  @override
  State<LikeButton> createState() => _LikeButtonState();
}

class _LikeButtonState extends State<LikeButton> {
  bool liked = false;

  @override
  Widget build(BuildContext context) => ModernIcon(
    'heart',
    size: 48,
    label: 'Like',
    active: liked,
    onTap: () => setState(() => liked = !liked),
  );
}
```

Use a lowercase icon slug from the [gallery](https://icon.whimsaas.online/).
A tap plays motion. Your app controls selection through `active`. Use
`ModernIconVariant.filled` for a permanent fill. Motion respects the
system setting exposed by MediaQuery. Test on your target devices.

## Request feedback

Pass a nullable `ModernIconStatus` from your app. Leave it null for normal taps.

```dart
ModernIcon('bookmark', label: 'Save', active: saved, status: status, onTap: save)
```

Set `status` to `ModernIconStatus.loading` while saving to show a spinner and
block repeat taps. Set it to `ModernIconStatus.success` after saving or
`ModernIconStatus.error` on failure. Clear it with `null` to restore the normal
color. Update `active` separately when selection changes. Use `successColor`
and `errorColor` to match your theme and show a readable result message.
Set `disabled: true` to dim the icon and block taps.

## License

[MIT](LICENSE). See [third-party marks](THIRD-PARTY-MARKS.md).

<!-- latest-release -->
## Changes in 0.3.0-alpha.5

### Published 2026-12-24 · 17 refined icons

- Film fills first, then scrolls its dividers upward while the frame stays still.
- Shuffle’s arrows now align. Recycle has curved turns, Motorcycle has a clearer silhouette and Slack uses a larger mark.
- Planet, CloudLightning, Store, PieChart and Student have clearer filled shapes. CloudSnow, SunDim and Divide use solid dots.
- FolderOpen, UserCog, Handshake and Vibrate are easier to read at small sizes.
