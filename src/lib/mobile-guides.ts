export const swiftVersion = "0.3.0-alpha.1";
export const swiftPackage = "https://github.com/soshubh/Modern-Icon.git";
export const swiftRelease = `https://github.com/soshubh/Modern-Icon/releases/tag/${swiftVersion}`;
export const composeInstall = 'implementation("io.github.soshubh:modern-icon-compose:0.3.0-alpha.1")';
export const composeUrl = "https://central.sonatype.com/artifact/io.github.soshubh/modern-icon-compose";
export const flutterInstall = "flutter pub add modern_icon:0.3.0-alpha.3";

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
      "Make sure mavenCentral() is in dependencyResolutionManagement.repositories in settings.gradle.kts.",
      "Add this line to dependencies in your app’s build.gradle.kts, then sync Gradle.",
    ],
    commands: [null, composeInstall],
    link: composeUrl,
    linkLabel: "View on Maven Central ↗",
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
    steps: ["Run this command in your Flutter app directory."],
    commands: [flutterInstall],
    link: "https://pub.dev/packages/modern_icon",
    linkLabel: "View on pub.dev ↗",
    example: `import 'package:flutter/widgets.dart';
import 'package:modern_icon/modern_icon.dart';

class SaveButton extends StatefulWidget {
  const SaveButton({super.key, required this.persist});
  final Future<void> Function(bool) persist;
  @override
  State<SaveButton> createState() => _SaveButtonState();
}

class _SaveButtonState extends State<SaveButton> {
  bool saved = false;
  ModernIconStatus? status;

  Future<void> save() async {
    if (status == ModernIconStatus.loading) return;
    final next = !saved;
    setState(() => status = ModernIconStatus.loading);
    try {
      await widget.persist(next);
    } catch (_) {
      if (mounted) setState(() => status = ModernIconStatus.error);
      return;
    }
    if (!mounted) return;
    setState(() {
      saved = next;
      status = ModernIconStatus.success;
    });
  }

  @override
  Widget build(BuildContext context) => ModernIcon(
    'bookmark', size: 48, active: saved, label: 'Save',
    status: status, onTap: save,
  );
}`,
  },
} as const;
