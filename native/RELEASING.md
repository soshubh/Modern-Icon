# Native releases

Add a [native JSON note](../.native-releases/README.md) with the implementation. The version PR increments the alpha number once per affected platform and updates its README and changelog. Merge the PR and check the release workflow summary before tagging the tested commit. Keep installation instructions for Swift pinned to the last confirmed tag until the new tag exists.

## Release all native alphas

After the version PR merges, run **Modern Icon checks and releases** on main with **Release native alphas** selected. Select **Publish missing web versions to npm** in the same run to include web. Each native release depends on its own checks. Existing tags are preserved. If a tagged publish failed, retry that separate workflow after fixing credentials.

Configure GitHub Actions secrets before running.

- `NATIVE_TAG_TOKEN` — fine-grained GitHub token restricted to this repository with Contents read/write for Flutter and React Native. The default workflow token would suppress downstream push triggers. Swift uses the built-in token.
- `CENTRAL_USERNAME` and `CENTRAL_PASSWORD` — Central Portal user token pair for the verified io.github.soshubh namespace.
- `SIGNING_KEY` — ASCII-armored private GPG key with a published public key. Put its passphrase in `SIGNING_PASSWORD`. The job signs the checked staging artifact and submits it for automatic publication. Check the Central Portal for pending deployments before retrying.

## React Native and Flutter manual tags

Push only the tag for the package you intend to release. Use the merged version from native/react-native/package.json for `modern-icon-native-v<version>` or native/flutter/pubspec.yaml for `modern_icon-v<version>`. Each tag workflow verifies the alpha version and changelog, then tests before publishing. Check the separate tag run and registry for confirmation. Keep npm trusted publishing set to publish-react-native.yml and pub.dev set to modern_icon-v{{version}}.


## SwiftUI

Swift Package Manager uses the root Package.swift. After pushing the
release commit, create and push the version tag:

```sh
version=$(head -1 native/swift/CHANGELOG.md | cut -d " " -f 2)
git tag "$version" && git push origin "refs/tags/$version"
```

Consumers can add https://github.com/soshubh/Modern-Icon.git in Xcode.
Select the ModernIcon product.

## Flutter manual fallback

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
After publication, use the version listed on pub.dev.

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
the successful compose job in GitHub Actions. Extract the artifact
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

Consumers can use `implementation("io.github.soshubh:modern-icon-compose:0.3.0-alpha.4")`.

## Release notes

The version PR adds a second-level heading and bullets to each affected CHANGELOG.md. Use a date for
source-only updates. Record website changes in src/CHANGELOG.md and regenerate the root CHANGELOG.md with npm run assets.
Changesets maintains the four web package histories. The website reads these
files at build time for /changelog. Update the package README and shared
guides when the public API changes.
