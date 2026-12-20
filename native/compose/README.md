# Modern Icon for Jetpack Compose

Android API 23 or later. For local setup, copy the module as modern-icon-compose,
include it in settings.gradle.kts and add `implementation(project(":modern-icon-compose"))`
to your app dependencies.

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
## Changes in 0.3.0-alpha.1

- Add 70 animated icons in outline and filled variants, bringing the catalog to 203. New icons include activity, areachart, asterisk, atsign, ban.
