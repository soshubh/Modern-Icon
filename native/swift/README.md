# Modern Icon for SwiftUI

Add `https://github.com/soshubh/Modern-Icon.git` in Xcode at exact version `0.3.0-alpha.1`. Check the [SwiftUI release status](../../CHANGELOG.md#swiftui) before selecting a newer version. Link ModernIcon to the app target. Requires iOS 15+ or macOS 12+.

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
## Changes in 0.3.0-alpha.3

- Add 323 animated icons across navigation, communication, design, devices, and more.
- Add 323 animated icons in outline and filled variants, bringing the catalog to 526. New icons include airplanelanding, airplanetakeoff, alignbottom, aligncenter, alignleft.
