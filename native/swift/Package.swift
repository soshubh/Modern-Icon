// swift-tools-version: 5.9
import PackageDescription

let package = Package(
    name: "ModernIcon",
    platforms: [.iOS(.v15), .macOS(.v12)],
    products: [.library(name: "ModernIcon", targets: ["ModernIcon"])],
    targets: [
        .target(name: "ModernIcon", resources: [.process("icons.json")]),
        .testTarget(name: "ModernIconTests", dependencies: ["ModernIcon"])
    ]
)
