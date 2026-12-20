import XCTest
@testable import ModernIcon

final class CatalogTests: XCTestCase {
    @MainActor func testDrawingData() {
        XCTAssertNotNil(Glyph.catalog["heart"])
        XCTAssertNotNil(Glyph.catalog["bookmark"])
        for (name, icon) in Glyph.catalog {
            _ = ModernIcon(name, active: true) {}
            for layer in icon.outline + icon.filled {
                XCTAssertTrue([1, 32].contains(layer.frames.count))
                for shape in layer.shapes { XCTAssertFalse(shape.path.isEmpty, name) }
            }
        }
    }
}
