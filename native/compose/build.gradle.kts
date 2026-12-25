plugins {
    `maven-publish`
    id("com.android.library")
    id("org.jetbrains.kotlin.android")
    id("org.jetbrains.kotlin.plugin.compose")
}
group = "io.github.soshubh"
version = "0.3.0-alpha.4"

android {
    namespace = "app.modernicon"
    compileSdk = 35
    defaultConfig { minSdk = 23 }
    compileOptions {
        sourceCompatibility = JavaVersion.VERSION_17
        targetCompatibility = JavaVersion.VERSION_17
    }
    kotlinOptions { jvmTarget = "17" }
    buildFeatures { compose = true }
    publishing { singleVariant("release") { withSourcesJar() } }
}
dependencies {
    api(platform("androidx.compose:compose-bom:2025.02.00"))
    api("androidx.compose.foundation:foundation")
    implementation("androidx.core:core:1.15.0")
}

val docsJar = tasks.register<Jar>("modernIconDocsJar") {
    archiveClassifier.set("javadoc")
    from("README.md", "LICENSE", "THIRD-PARTY-MARKS.md")
}

publishing {
    repositories {
        maven {
            name = "staging"
            url = layout.buildDirectory.dir("staging").get().asFile.toURI()
        }
    }
    publications {
        create<MavenPublication>("release") {
            afterEvaluate { from(components["release"]) }
            artifactId = "modern-icon-compose"
            artifact(docsJar)
            pom {
                name.set("Modern Icon Compose")
                description.set("Animated icons for Android Jetpack Compose with controlled selection.")
                url.set("https://icon.whimsaas.online/mobile/android-compose")
                licenses {
                    license {
                        name.set("MIT License")
                        url.set("https://opensource.org/license/mit")
                    }
                }
                developers {
                    developer {
                        id.set("soshubh")
                        name.set("Shubh Singh")
                        url.set("https://github.com/soshubh")
                    }
                }
                scm {
                    connection.set("scm:git:https://github.com/soshubh/Modern-Icon.git")
                    developerConnection.set("scm:git:ssh://git@github.com/soshubh/Modern-Icon.git")
                    url.set("https://github.com/soshubh/Modern-Icon")
                }
            }
        }
    }
}
