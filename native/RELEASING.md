# Native releases

All three packages use version 0.3.0-alpha.0 for their first preview.
Review the native workflow results on GitHub before publishing.

## SwiftUI

Swift Package Manager uses the root Package.swift. After pushing the
release commit, create and push the version tag:

```sh
git tag 0.3.0-alpha.0
git push origin 0.3.0-alpha.0
```

Consumers can add https://github.com/soshubh/Modern-Icon.git in Xcode.
Select the ModernIcon product.

## Flutter

From the repository root, with Flutter installed

```sh
cd native/flutter
flutter pub get
flutter analyze
flutter test
flutter pub publish --dry-run
flutter pub publish
```

Review the archive and complete the Google authentication prompt.
After publication, install with `flutter pub add modern_icon:0.3.0-alpha.0`.

## Android Compose

Sign into https://central.sonatype.com/ with GitHub and confirm the
io.github.soshubh namespace is verified. Generate a publishing token at
https://central.sonatype.org/publish/generate-portal-token/ if using the API.
This workflow uses manual ZIP upload, so no token is needed locally.

Install JDK 17, Android SDK 35, Gradle 8.10.2 and GnuPG. Create a
GPG signing key with `gpg --full-generate-key` if needed. List its
fingerprint with `gpg --list-secret-keys --keyid-format long`. Publish
the public key to a keyserver supported by Central following
https://central.sonatype.org/publish/requirements/gpg/ .

Build in a fresh checkout or download the compose-staging artifact from
the successful Native previews GitHub Actions run. Extract the artifact
into native/compose/build/staging/ so the io/ directory sits inside it.

```sh
gradle -p native/compose assembleRelease publishReleasePublicationToStagingRepository
python3 scripts/central-bundle.py native/compose/build/staging
python3 scripts/central-bundle.py native/compose/build/staging --sign YOUR_GPG_FINGERPRINT
```

Replace YOUR_GPG_FINGERPRINT with the full fingerprint. Upload the
generated *-central.zip at https://central.sonatype.com/publishing/deployments
and review validation before publishing. The script refuses to overwrite
an existing ZIP. Keep private keys and passphrases off GitHub.

Consumers can use `implementation("io.github.soshubh:modern-icon-compose:0.3.0-alpha.0")`.
