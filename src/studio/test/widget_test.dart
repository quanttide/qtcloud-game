import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:qtcloud_game_studio/main.dart';
import 'package:shared_preferences/shared_preferences.dart';

void main() {
  testWidgets('首屏是清点单，未满时提审入口锁死', (tester) async {
    SharedPreferences.setMockInitialValues({});
    await tester.pumpWidget(const QtcloudGameStudioApp());
    await tester.pumpAndSettle();

    expect(find.text('量潮游戏云 · 工作台'), findsOneWidget);
    expect(find.text('已完成 0 / 17'), findsOneWidget);
    expect(find.text('代码与依赖'), findsOneWidget);

    final gate = tester.widget<FilledButton>(find.byType(FilledButton));
    expect(gate.onPressed, isNull);
    expect(find.text('提审入口（锁）'), findsOneWidget);
  });
}
