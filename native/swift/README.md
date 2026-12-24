# Modern Icon for SwiftUI

Add `https://github.com/soshubh/Modern-Icon.git` in Xcode at exact version `0.3.0-alpha.4`. Check the [SwiftUI release status](../../CHANGELOG.md#swiftui) before selecting a newer version. Link ModernIcon to the app target. Requires iOS 15+ or macOS 12+.

```swift
import SwiftUI
import ModernIcon

struct SaveButton: View {
    @State private var saved = false
    var body: some View {
        ModernIcon("bookmark", size: 44, active: saved, label: "Save") {
            saved.toggle()
        }
    }
}
```

## Request feedback

Use ProgressView while saving and disable the control with .disabled(isSaving). Update active after confirmation and show a retry action on failure. ModernIcon has no status parameter.

[Changelog](CHANGELOG.md)

<!-- latest-release -->
## Changes in 0.3.0-alpha.4

### Published 2026-12-24 · 17 refined icons

- Film fills first, then scrolls its dividers upward while the frame stays still.
- Shuffle’s arrows now align. Recycle has curved turns, Motorcycle has a clearer silhouette and Slack uses a larger mark.
- Planet, CloudLightning, Store, PieChart and Student have clearer filled shapes. CloudSnow, SunDim and Divide use solid dots.
- FolderOpen, UserCog, Handshake and Vibrate are easier to read at small sizes.
