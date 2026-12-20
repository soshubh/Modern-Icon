import 'dart:io';
import 'dart:typed_data';
import 'package:flutter/services.dart';
import 'package:flutter/widgets.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:modern_icon/modern_icon.dart';

void main() {
  TestWidgetsFlutterBinding.ensureInitialized();
  final bytes = File('assets/icons.json').readAsBytesSync();
  testWidgets('tap updates selection and plays to completion', (tester) async {
    tester.binding.defaultBinaryMessenger.setMockMessageHandler('flutter/assets', (message) async {
      return ByteData.sublistView(bytes);
    });
    var selected = false;
    await tester.pumpWidget(Directionality(
      textDirection: TextDirection.ltr,
      child: Center(child: StatefulBuilder(builder: (context, update) {
        return ModernIcon('home', active: selected, label: 'Home',
          onTap: () => update(() => selected = !selected));
      })),
    ));
    await tester.pumpAndSettle();
    await tester.tap(find.byType(ModernIcon));
    await tester.pumpAndSettle();
    expect(selected, isTrue);
    expect(tester.takeException(), isNull);
  });
}
