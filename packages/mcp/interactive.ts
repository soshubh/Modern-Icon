import type { IconDef } from "../../src/lib/icon-model";
import type { mcpPlatforms } from "../../src/lib/mcp";

export function toggle(platform: typeof mcpPlatforms[number], { name, slug }: IconDef) {
  switch (platform) {
    case "react": return `"use client";
import { useState } from "react";
import "modern-icon-react/styles.css";
import { ${name} as Glyph, useIconState } from "modern-icon-react";

export function ${name}Toggle() {
  const [active, setActive] = useState(false);
  const { state, handlers } = useIconState();
  return (
    <button type="button" {...handlers} aria-label="${name}" aria-pressed={active}
      onClick={() => setActive(value => !value)}>
      <Glyph size={24} state={state} active={active} />
    </button>
  );
}`;
    case "vue": return `<script setup>
import { ref } from "vue";
import { ${name} as Glyph } from "modern-icon-vue";
const active = ref(false);
</script>
<template>
  <button type="button" aria-label="${name}" :aria-pressed="active" @click="active = !active">
    <Glyph :active="active" />
  </button>
</template>`;
    case "svelte": return `<script>
  import { ${name} as Glyph } from "modern-icon-svelte";
  let active = $state(false);
</script>
<button type="button" aria-label="${name}" aria-pressed={active} onclick={() => active = !active}>
  <Glyph {active} />
</button>`;
    case "javascript": return `<button type="button" aria-label="${name}" aria-pressed="false" id="toggle-${slug}">
  <modern-icon name="${slug}" active="false"></modern-icon>
</button>
<script type="module">
  import "modern-icon/icons/${slug}";
  const button = document.getElementById("toggle-${slug}");
  button.addEventListener("click", () => {
    const active = String(button.getAttribute("aria-pressed") !== "true");
    button.setAttribute("aria-pressed", active);
    button.querySelector("modern-icon").setAttribute("active", active);
  });
</script>`;
    case "react-native": return `import { useState } from "react";
import { ${name} as Glyph } from "modern-icon-native";

export function ${name}Toggle() {
  const [active, setActive] = useState(false);
  return <Glyph size={28} active={active} accessibilityLabel="${name}"
    hitSlop={10} onPress={() => setActive(value => !value)} />;
}`;
    case "swiftui": return `import SwiftUI
import ModernIcon

struct ${name}Toggle: View {
    @State private var active = false
    var body: some View {
        ModernIcon("${slug}", size: 44, active: active, label: "${name}") {
            active.toggle()
        }
    }
}`;
    case "android-compose": return `import androidx.compose.runtime.*
import androidx.compose.ui.unit.dp
import app.modernicon.ModernIcon

@Composable
fun ${name}Toggle() {
    var active by remember { mutableStateOf(false) }
    ModernIcon("${slug}", size = 48.dp, active = active, label = "${name}") {
        active = !active
    }
}`;
    case "flutter": return `import 'package:flutter/widgets.dart';
import 'package:modern_icon/modern_icon.dart';

class ${name}Toggle extends StatefulWidget {
  const ${name}Toggle({super.key});
  @override
  State<${name}Toggle> createState() => _${name}ToggleState();
}

class _${name}ToggleState extends State<${name}Toggle> {
  bool active = false;
  @override
  Widget build(BuildContext context) => ModernIcon(
    '${slug}', size: 48, label: '${name}', active: active,
    onTap: () => setState(() => active = !active),
  );
}`;
  }
}
