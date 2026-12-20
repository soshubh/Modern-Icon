# Modern Icon for Flutter

133 animated icons for Flutter apps. This alpha includes the full catalog.

## Install

After the alpha is published, run `flutter pub add modern_icon:0.3.0-alpha.0`.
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

Use a lowercase icon slug from the [gallery](https://modern-icon.vercel.app/).
A tap plays motion. Your app controls selection through `active`. Use
`ModernIconVariant.filled` for a permanent fill. Motion respects the
system setting exposed by MediaQuery. Test on your target devices.

## License

[MIT](LICENSE). See [third-party marks](THIRD-PARTY-MARKS.md).
