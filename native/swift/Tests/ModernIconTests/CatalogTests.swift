import XCTest
@testable import ModernIcon

final class CatalogTests: XCTestCase {
    @MainActor func testDrawingData() {
        XCTAssertEqual(Glyph.catalog.count, 133)
        for (name, icon) in Glyph.catalog {
            _ = ModernIcon(name, active: true) {}
            for layer in icon.outline + icon.filled {
                XCTAssertTrue([1, 32].contains(layer.frames.count))
                for shape in layer.shapes { XCTAssertFalse(shape.path.isEmpty, name) }
            }
        }
    }
}
