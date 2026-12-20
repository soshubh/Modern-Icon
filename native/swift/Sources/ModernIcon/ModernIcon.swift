import SwiftUI

struct ShapeData: Decodable {
    let commands: [[CGFloat]]
    let fill: Bool
    let stroke: CGFloat

    var path: Path {
        var path = Path()
        for c in commands {
            func point(_ i: Int) -> CGPoint { CGPoint(x: c[i], y: c[i+1]) }
            switch c[0] {
            case 0: path.move(to: point(1))
            case 1: path.addLine(to: point(1))
            case 2: path.addQuadCurve(to: point(3), control: point(1))
            case 3: path.addCurve(to: point(5), control1: point(1), control2: point(3))
            default: path.closeSubpath()
            }
        }
        return path
    }
}

struct Layer: Decodable {
    let frames: [[CGFloat]]
    let shapes: [ShapeData]
    let cut: Bool
}

struct Glyph: Decodable {
    let outline: [Layer]
    let filled: [Layer]
    let ms: Double

    static let catalog: [String: Glyph] = {
        guard let url = Bundle.module.url(forResource: "icons", withExtension: "json"),
              let data = try? Data(contentsOf: url),
              let icons = try? JSONDecoder().decode([String: Glyph].self, from: data)
        else { assertionFailure("Invalid ModernIcon catalog"); return [:] }
        return icons
    }()
}

private final class Playback: ObservableObject {
    @Published var frameIndex = 0
    @Published var replay = 0
}

public struct ModernIcon: View {
    public enum Variant { case outline, filled }
    private let name: String
    private let size: CGFloat
    private let strokeWidth: CGFloat
    private let color: Color
    private let active: Bool
    private let variant: Variant
    private let label: String
    private let action: (() -> Void)?
    @Environment(\.accessibilityReduceMotion) private var reduceMotion
    @StateObject private var playback = Playback()

    public init(_ name: String, size: CGFloat = 24, strokeWidth: CGFloat = 1.25,
                color: Color = .primary, variant: Variant = .outline, active: Bool = false,
                label: String? = nil, action: (() -> Void)? = nil) {
        self.name = name.lowercased()
        self.size = size
        self.strokeWidth = strokeWidth
        self.color = color
        self.variant = variant
        self.active = active
        self.label = label ?? name
        self.action = action
    }

    public var body: some View {
        if let icon = Glyph.catalog[name] {
            if let action {
                Button {
                    playback.replay += 1
                    action()
                } label: {
                    drawing(icon)
                }
                .buttonStyle(.plain)
                .accessibilityLabel(Text(label))
                .accessibilityAddTraits(active ? .isSelected : [])
                .task(id: playback.replay) {
                    playback.frameIndex = 0
                    guard playback.replay > 0, !reduceMotion else { return }
                    let start = ProcessInfo.processInfo.systemUptime
                    while !Task.isCancelled {
                        let t = (ProcessInfo.processInfo.systemUptime - start) * 1000 / icon.ms
                        if t >= 1 { playback.frameIndex = 0; break }
                        playback.frameIndex = 1 + Int(t * 30)
                        try? await Task.sleep(nanoseconds: 16_666_667)
                    }
                }
            } else {
                drawing(icon).accessibilityHidden(true)
            }
        }
    }

    private func drawing(_ icon: Glyph) -> some View {
        let layers = (active || variant == .filled) ? icon.filled : icon.outline
        let index = reduceMotion ? 0 : playback.frameIndex
        return Canvas { context, bounds in
            context.scaleBy(x: bounds.width / 24, y: bounds.height / 24)
            context.drawLayer { isolated in
                for layer in layers {
                    var ctx = isolated
                    let f = layer.frames[layer.frames.count == 1 ? 0 : index]
                    ctx.concatenate(CGAffineTransform(a: f[0], b: f[1], c: f[2], d: f[3], tx: f[4], ty: f[5]))
                    ctx.opacity = Double(f[6])
                    if layer.cut { ctx.blendMode = .destinationOut }
                    let ink = GraphicsContext.Shading.color(layer.cut ? .black : color)
                    for shape in layer.shapes {
                        let path = shape.path
                        if shape.fill { ctx.fill(path, with: ink) }
                        if shape.stroke > 0 {
                            ctx.stroke(path, with: ink, style: StrokeStyle(
                                lineWidth: strokeWidth * shape.stroke, lineCap: .round, lineJoin: .round))
                        }
                    }
                }
            }
        }.frame(width: size, height: size)
    }
}
