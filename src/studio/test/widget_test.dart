import 'package:flutter_test/flutter_test.dart';

import 'package:qtcloud_game_studio/main.dart';

void main() {
  testWidgets('应用壳渲染标题与占位说明', (WidgetTester tester) async {
    await tester.pumpWidget(const QtcloudGameStudioApp());

    expect(find.text('量潮游戏云'), findsOneWidget);
    expect(find.text('工作台内容待上架'), findsOneWidget);
  });
}
