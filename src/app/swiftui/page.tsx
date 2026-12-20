import Link from "next/link";

export const metadata = {
  title: "SwiftUI · Modern Icon",
  description: "Install Modern Icon for SwiftUI with Swift Package Manager and add animated icons to your app.",
};

export default function SwiftUIGuide() {
  return (
    <main className="max-w-2xl space-y-10 pb-24 pt-16 md:pt-24">
      <header className="space-y-4">
        <Link href="/documentation#mobile" className="text-sm text-accent hover:underline">
          ← Installation documentation
        </Link>
        <h1 className="text-4xl font-semibold tracking-tight md:text-6xl">Modern Icon for SwiftUI</h1>
        <p className="text-lg leading-relaxed text-muted">
          Animated icons for iOS 15+ and macOS 12+. Add the alpha package with Swift Package Manager.
        </p>
      </header>
      <section className="space-y-4">
        <h2 className="text-xl font-semibold">Install in Xcode</h2>
        <p className="leading-relaxed text-muted">
          Choose File → Add Package Dependencies in Xcode and enter this package URL.
        </p>
        <code className="block break-all rounded-xl border border-line-strong bg-surface px-4 py-3 font-mono text-sm">
          https://github.com/soshubh/Modern-Icon.git
        </code>
        <p className="leading-relaxed text-muted">
          Select exact version 0.3.0-alpha.0, then add the ModernIcon product to your app target.
          Xcode uses the repository’s Package.swift manifest to resolve the package.
        </p>
      </section>
      <section className="space-y-4">
        <h2 className="text-xl font-semibold">Add an icon</h2>
        <p className="leading-relaxed text-muted">
          Bind active to your app’s selection. The action plays the tap animation and updates the saved state.
        </p>
        <pre className="overflow-x-auto rounded-xl border border-line-strong bg-surface p-5 font-mono text-sm leading-6"><code>{`import SwiftUI
import ModernIcon

struct SaveButton: View {
    @State private var saved = false

    var body: some View {
        ModernIcon("bookmark", size: 44, color: .blue, active: saved, label: "Save") {
            saved.toggle()
        }
    }
}`}</code></pre>
      </section>
      <Link href="/documentation#swiftui" className="text-sm text-accent hover:underline">
        View all installation guides →
      </Link>
    </main>
  );
}
