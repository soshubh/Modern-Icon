# Modern Icon native previews

These alpha renderers share the icons in the web library. React Native is available on npm, SwiftUI through Swift Package Manager, and Flutter on pub.dev. Android Compose uses Maven Central. For local setup, [download the source](https://github.com/soshubh/Modern-Icon/archive/refs/heads/main.zip) and unzip it. The existing web npm packages target browsers.

Each icon defaults to a 24-unit outline with a 1.25-unit stroke. Set a color that contrasts with your background. Pass a tap handler to play the icon's animation and run your action. Without a handler the icon is decorative. Use a padded or larger touch target and supply a localized accessibility label.

Your app owns selection. Bind `active` to a boolean, for example a saved item or the current route. An outline stays filled while active. The filled variant always stays filled. A tap alone never selects an icon. Repeated taps restart motion. Use the same callback to update app state and roll it back if a save fails.

## Published 2026-12-24

React Native 0.3.0-alpha.7, Flutter 0.3.0-alpha.5, SwiftUI 0.3.0-alpha.4 and Android Compose 0.3.0-alpha.4 include [17 icon refinements](../CHANGELOG.md#universal).

## React Native and Expo

In an Expo app run

```sh
npx expo install react-native-svg
npm install modern-icon-native@alpha
```

For a bare React Native app, install a compatible react-native-svg 15.x version, run `npm install modern-icon-native@alpha` and rebuild the app with its native dependencies. Use named imports.

```tsx
import { useState } from "react";
import { Heart } from "modern-icon-native";

export function LikeButton() {
  const [liked, setLiked] = useState(false);
  return (
    <Heart size={28} color="#da3460" active={liked}
      accessibilityLabel="Like" hitSlop={10}
      onPress={() => setLiked(value => !value)} />
  );
}
```

## SwiftUI for iOS 15+ and macOS 12+

In Xcode, add `https://github.com/soshubh/Modern-Icon.git` as a package dependency using exact version `0.3.0-alpha.4`. Check the [SwiftUI release status](../CHANGELOG.md#swiftui) before selecting a newer version. Link the `ModernIcon` product to your app target. For local development, the package at `native/swift` can also be added directly.

```swift
import SwiftUI
import ModernIcon

struct SaveButton: View {
    @State private var saved = false

    var body: some View {
        ModernIcon("bookmark", size: 44, color: .blue, active: saved, label: "Save") {
            saved.toggle()
        }
    }
}
```

## Android Jetpack Compose

For Android API 23+, include `mavenCentral()` in `dependencyResolutionManagement.repositories` in `settings.gradle.kts`. Add the [Maven Central package](https://central.sonatype.com/artifact/io.github.soshubh/modern-icon-compose) to your app’s `build.gradle.kts` and sync Gradle.

```kotlin
dependencies {
    implementation("io.github.soshubh:modern-icon-compose:0.3.0-alpha.4")
}
```

```kotlin
import androidx.compose.runtime.*
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.unit.dp
import app.modernicon.ModernIcon

@Composable
fun SaveButton() {
    var saved by remember { mutableStateOf(false) }
    ModernIcon("bookmark", size = 48.dp, color = Color.Blue, active = saved, label = "Save") {
        saved = !saved
    }
}
```

## Flutter

Run `flutter pub add modern_icon:0.3.0-alpha.5` in your Flutter app. The package is available on [pub.dev](https://pub.dev/packages/modern_icon). For local development, copy `native/flutter` to `vendor/modern_icon` and use the path dependency below instead.

```yaml
dependencies:
  modern_icon:
    path: vendor/modern_icon
```

```dart
import 'package:flutter/widgets.dart';
import 'package:modern_icon/modern_icon.dart';

class SaveButton extends StatefulWidget {
  const SaveButton({super.key});
  @override
  State<SaveButton> createState() => _SaveButtonState();
}

class _SaveButtonState extends State<SaveButton> {
  bool saved = false;
  @override
  Widget build(BuildContext context) => ModernIcon(
    'bookmark', size: 48, active: saved, label: 'Save',
    onTap: () => setState(() => saved = !saved),
  );
}
```

## How the shared renderer data works

Run `npm run build:native` from the repository root with Node 24, the project dependencies and Chrome installed. The generator builds the web component, then samples its click animation in headless Chrome. It converts each shape into a vector path and records affine transforms and opacity per layer. Frame zero is rest. The next 31 frames span a click. Cut-out layers erase only the icon's own pixels. Swift consumes numeric path commands, and the other renderers use SVG path strings. Ship the generated files with the packages. Chrome is only needed for regeneration.

The native previews include the entire catalog in each package. They use sampled tap motion and switch directly between outline and filled geometry. The web liquid fill transition, hover animations, controlled motion prop and per-icon tree shaking are not implemented in these previews. Web bundle figures do not apply. Profile on devices before shipping.

## Verification

- React Native: in `native/react-native`, run `npm install --legacy-peer-deps` then `npm test`.
- Swift: run `swift test --package-path native/swift` with Xcode and XCTest installed.
- Android: run `gradle -p native/compose assembleDebug` with Gradle 8.10.2 and JDK 17.
- Flutter: run `flutter test` in `native/flutter`.

Before release, check physical devices for color contrast, transparent cut-outs, rapid taps, reduced motion, accessibility labels and selection after animation. See each package's LICENSE and THIRD-PARTY-MARKS.md.

## Request feedback by platform

**react-native** Use disabled with onPress to block repeated taps. While saving, show ActivityIndicator in the parent. Update active on confirmation and announce errors with a retry action. This renderer has no status prop.

**android-compose** Keep request state in the host composable. Show CircularProgressIndicator while saving and restore the icon on completion. Update active on success and use a Snackbar with a retry action on failure. The icon has no status parameter.

**flutter** Flutter supports optional request feedback. Set status to ModernIconStatus.loading to show a ring and block taps. Use ModernIconStatus.success or ModernIconStatus.error for the outcome, then null to reset. Set disabled to block taps independently. Keep active bound to selection and show a readable result message.

**swiftui** Use ProgressView while saving and disable the control with .disabled(isSaving). Update active after confirmation and show a retry action on failure. ModernIcon has no status parameter.
