# Modern Icon for Jetpack Compose

For Android API 23+, include `mavenCentral()` in `dependencyResolutionManagement.repositories` in `settings.gradle.kts`. Add the [Maven Central package](https://central.sonatype.com/artifact/io.github.soshubh/modern-icon-compose) to your app’s `build.gradle.kts` and sync Gradle.

```kotlin
dependencies {
    implementation("io.github.soshubh:modern-icon-compose:0.3.0-alpha.2")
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

- Refine 17 icons. Film now scrolls upward without squeezing. Align Shuffle’s arrows, round Recycle’s turns and clarify the filled details in Planet, CloudLightning, Store, PieChart and Student. Improve small-size legibility in CloudSnow, SunDim, Divide, FolderOpen, UserCog, Handshake, Vibrate, Motorcycle and Slack.
