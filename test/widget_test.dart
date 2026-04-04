import 'package:ctrl_shift/main.dart';
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';

void main() {
  testWidgets('smoke: shell shows Habits and tab switches route', (WidgetTester tester) async {
    await tester.pumpWidget(
      const MediaQuery(
        data: MediaQueryData(size: Size(400, 800)),
        child: CtrlShiftApp(),
      ),
    );
    await tester.pumpAndSettle();

    expect(find.byKey(const ValueKey<String>('screen-habits')), findsOneWidget);

    await tester.tap(find.text('Journal'));
    await tester.pumpAndSettle();

    expect(find.byKey(const ValueKey<String>('screen-journal')), findsOneWidget);
  });
}
