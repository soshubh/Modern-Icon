# Modern Icon for Jetpack Compose

For Android API 23+, include `mavenCentral()` in `dependencyResolutionManagement.repositories` in `settings.gradle.kts`. Add the [Maven Central package](https://central.sonatype.com/artifact/io.github.soshubh/modern-icon-compose) to your app’s `build.gradle.kts` and sync Gradle.

```kotlin
dependencies {
    implementation("io.github.soshubh:modern-icon-compose:0.3.0-alpha.4")
}
```

## Usage

```kotlin
import androidx.compose.runtime.*
import androidx.compose.ui.unit.dp
import app.modernicon.ModernIcon

@Composable
fun SaveButton() {
    var saved by remember { mutableStateOf(false) }
    ModernIcon("bookmark", size = 48.dp, active = saved, label = "Save") {
        saved = !saved
    }
}
```

Use a lowercase icon slug. Pass an onClick handler for tap animation.
The app controls active selection separately. The filled variant stays
filled. Pass reducedMotion = true to suppress tap motion.

[MIT license](LICENSE) · [Brand marks](THIRD-PARTY-MARKS.md)

## Request feedback

Keep request state in the host composable. Show CircularProgressIndicator while saving and restore the icon on completion. Update active on success and use a Snackbar with a retry action on failure. The icon has no status parameter.

[Changelog](CHANGELOG.md)

<!-- latest-release -->
## Changes in 0.3.0-alpha.4

### Published 2026-12-24 · 17 refined icons

- Film fills first, then scrolls its dividers upward while the frame stays still.
- Shuffle’s arrows now align. Recycle has curved turns, Motorcycle has a clearer silhouette and Slack uses a larger mark.
- Planet, CloudLightning, Store, PieChart and Student have clearer filled shapes. CloudSnow, SunDim and Divide use solid dots.
- FolderOpen, UserCog, Handshake and Vibrate are easier to read at small sizes.
