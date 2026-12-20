plugins {
    id("com.android.library")
    id("org.jetbrains.kotlin.android")
    id("org.jetbrains.kotlin.plugin.compose")
}
group = "app.modernicon"
version = "0.3.0-alpha.0"

android {
    namespace = "app.modernicon"
    compileSdk = 35
    defaultConfig { minSdk = 23 }
    buildFeatures { compose = true }
}
dependencies {
    api(platform("androidx.compose:compose-bom:2025.02.00"))
    api("androidx.compose.foundation:foundation")
    implementation("androidx.core:core:1.15.0")
}
