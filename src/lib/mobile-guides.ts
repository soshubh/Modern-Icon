export const mobileGuides = {
  "react-native": {
    title: "React Native and Expo",
    description: "Animated icons for React Native and Expo apps.",
    steps: [
      "In an Expo app, install the SVG dependency with the Expo CLI. For bare React Native, install a compatible react-native-svg 15.x and rebuild the native app.",
      "Install the Modern Icon alpha in your app directory.",
    ],
    commands: ["npx expo install react-native-svg", "npm install modern-icon-native@alpha"],
    link: "https://www.npmjs.com/package/modern-icon-native",
    linkLabel: "View on npm ↗",
    example: `import { useState } from "react";
import { Heart } from "modern-icon-native";

export function LikeButton() {
  const [liked, setLiked] = useState(false);
  return (
    <Heart size={28} color="#da3460" accessibilityLabel="Like"
      active={liked} onPress={() => setLiked(value => !value)} />
  );
}`,
  },
  "android-compose": {
    title: "Android Compose",
    description: "Animated icons for Jetpack Compose on Android API 23 and later.",
    steps: [
      "Download the source and copy native/compose into your app repository as modern-icon-compose. Your host project must provide the Android library, Kotlin Android and Compose plugins.",
      "Include the module in settings.gradle.kts.",
      "Add this dependency to the app module’s build.gradle.kts.",
    ],
    commands: [null, 'include(":modern-icon-compose")', 'implementation(project(":modern-icon-compose"))'],
    link: "https://github.com/soshubh/Modern-Icon/archive/refs/heads/main.zip",
    linkLabel: "Download source ↓",
    example: `import androidx.compose.runtime.*
import androidx.compose.ui.unit.dp
import app.modernicon.ModernIcon

@Composable
fun SaveButton() {
    var saved by remember { mutableStateOf(false) }
    ModernIcon("bookmark", size = 48.dp, active = saved, label = "Save") {
        saved = !saved
    }
}`,
  },
  flutter: {
    title: "Flutter",
    description: "Animated icons for Flutter apps.",
    steps: ["Run this command in your Flutter app directory to add the alpha package."],
    commands: ["flutter pub add modern_icon:0.3.0-alpha.0"],
    link: "https://pub.dev/packages/modern_icon",
    linkLabel: "View on pub.dev ↗",
    example: `import 'package:flutter/widgets.dart';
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
}`,
  },
} as const;
