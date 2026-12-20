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
