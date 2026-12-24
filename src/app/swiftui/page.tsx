import { swiftAvailability } from "@/lib/changelog";
import { swiftPackage, swiftRelease, swiftVersion } from "@/lib/mobile-guides";
import { nativeFeedback } from "@/lib/native-feedback";
import Link from "next/link";
import { InstallSnippet } from "@/components/InstallSnippet";
import { PlatformGuideLayout, guideSectionClass, guideHeadingClass, guideCodeClass } from "@/components/PlatformGuideLayout";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  title: "SwiftUI · Modern Icon",
  description: "Install Modern Icon for SwiftUI with Swift Package Manager and add animated icons to your app.",
  path: "/swiftui",
});

const sections = [
  { id: "install", title: "Install in Xcode" },
  { id: "usage", title: "Add an icon" },
  { id: "appearance", title: "Appearance options" },
  { id: "selection", title: "Selection and motion" },
  { id: "accessibility", title: "Accessibility" },
  { id: "troubleshooting", title: "Troubleshooting" },
];

export default function SwiftUIGuide() {
  const availability = swiftAvailability();
  return (
    <PlatformGuideLayout platform="swiftui" title="Modern Icon for SwiftUI"
      description="Animated icons for iOS 15+ and macOS 12+. Install with Swift Package Manager and use selection to control the icon appearance."
      sections={sections}>
      <section id="install" className={guideSectionClass}>
        <h2 className={guideHeadingClass}>Install in Xcode</h2>
        <p className="text-muted">Choose File → Add Package Dependencies in Xcode and enter the package URL.</p>
        <InstallSnippet value={swiftPackage} label="Copy Swift package URL" />
        <p className="text-muted">Select exact version {swiftVersion} and add the ModernIcon product to your app target. The repository contains the Package.swift manifest.</p>
        {availability && <p className="text-muted">{availability}</p>}
        <a href={swiftRelease} className="text-sm text-accent hover:underline">View Swift package tag ↗</a>
      </section>
      <section id="usage" className={guideSectionClass}>
        <h2 className={guideHeadingClass}>Add an icon</h2>
        <p className="text-muted">Import ModernIcon and pass an icon name. Providing an action makes the icon a button.</p>
        <pre className={guideCodeClass}><code>{`import SwiftUI
import ModernIcon

struct SaveButton: View {
    @State private var saved = false

    var body: some View {
        ModernIcon("bookmark", size: 44, color: .blue, active: saved, label: "Save") {
            saved.toggle()
        }
    }
}`}</code></pre>
        <Link href="/#library" className="text-sm text-accent hover:underline">Browse available icons ↗</Link>
      </section>
      <section id="appearance" className={guideSectionClass}>
        <h2 className={guideHeadingClass}>Appearance options</h2>
        <p className="text-muted">Set size in points, strokeWidth for outlined paths, and color using SwiftUI Color. The default variant is outline. Use filled for a permanently filled icon.</p>
        <pre className={guideCodeClass}><code>{`ModernIcon("heart", size: 32, strokeWidth: 1.5,
           color: .red, variant: .filled)`}</code></pre>
      </section>
      <section id="selection" className={guideSectionClass}>
        <h2 className={guideHeadingClass}>Selection and motion</h2>
        <p className="text-muted">Bind active to your app’s selection state. An active icon uses its filled appearance. Tapping an icon with an action plays its animation, and the filled variant stays filled in either state.</p>
        <p className="text-muted">{nativeFeedback.swiftui}</p>
      </section>
      <section id="accessibility" className={guideSectionClass}>
        <h2 className={guideHeadingClass}>Accessibility</h2>
        <p className="text-muted">Give interactive icons a meaningful label, such as “Save”. The button exposes its selected state to accessibility services. Decorative icons are hidden from accessibility, and the component respects the system Reduce Motion setting.</p>
      </section>
      <section id="troubleshooting" className={guideSectionClass}>
        <h2 className={guideHeadingClass}>Troubleshooting</h2>
        <p className="text-muted">If the import fails, check that ModernIcon is linked to the app target and that Xcode resolved the selected package version. If an icon is missing, check its name in the icon library. Swift package resolution requires access to the repository.</p>
        <Link href="/documentation#mobile" className="text-sm text-accent hover:underline">View all installation guides ↗</Link>
      </section>
    </PlatformGuideLayout>
  );
}
