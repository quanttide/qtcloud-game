import 'package:flutter_test/flutter_test.dart';
import 'package:qtcloud_game_studio/checklist_data.dart';
import 'package:qtcloud_game_studio/checklist_store.dart';
import 'package:shared_preferences/shared_preferences.dart';

void main() {
  setUp(() => SharedPreferences.setMockInitialValues({}));

  test('清点单是 17 项 5 组', () {
    expect(kGroups.length, 5);
    expect(ChecklistStore.items.length, 17);
  });

  test('三问缺一不许勾，红灯项证据要落到文件或链接', () {
    final c1 = ChecklistStore.items.firstWhere((item) => item.id == 'c1');
    expect(canCheck(c1, const CheckAnswer()), isFalse);
    expect(canCheck(c1, const CheckAnswer(source: '自研')), isFalse);
    expect(canCheck(c1, const CheckAnswer(source: '自研', license: '自有')),
        isFalse);
    expect(
        canCheck(c1, const CheckAnswer(source: '自研', license: '自有', evidence: 'git log')),
        isTrue);

    final m1 = ChecklistStore.items.firstWhere((item) => item.id == 'm1');
    expect(
        canCheck(m1, const CheckAnswer(source: '原站', license: 'CC0', evidence: '口头确认')),
        isFalse);
    expect(
        canCheck(
            m1, const CheckAnswer(source: 'Pixabay', license: 'CC0', evidence: 'assets-clearance/music/bgm.png')),
        isTrue);
  });

  test('勾选落盘，重开浏览器仍在', () async {
    final store = ChecklistStore('qtgame-tycoon');
    await store.load();
    expect(store.complete, isFalse);
    expect(store.done, 0);

    await store.setAnswer('c1',
        const CheckAnswer(source: '自研', license: '自有', evidence: 'git log'));
    await store.setChecked('c1', true);
    expect(store.done, 1);

    final reopened = ChecklistStore('qtgame-tycoon');
    await reopened.load();
    expect(reopened.done, 1);
    expect(reopened.answerOf('c1').source, '自研');
  });

  test('证据被清空后自动退勾', () async {
    final store = ChecklistStore('qtgame-tycoon');
    await store.load();
    await store.setAnswer('c1',
        const CheckAnswer(source: '自研', license: '自有', evidence: 'git log'));
    await store.setChecked('c1', true);
    await store.setAnswer('c1', const CheckAnswer(source: '自研', license: '自有'));

    final reopened = ChecklistStore('qtgame-tycoon');
    await reopened.load();
    expect(reopened.done, 0);
  });

  test('未满时导出的整单写明禁止提审', () async {
    final store = ChecklistStore('qtgame-tycoon');
    await store.load();
    final markdown = store.exportMarkdown();
    expect(markdown, contains('0 / 17'));
    expect(markdown, contains('禁止提审'));
    expect('|'.allMatches(markdown).length, greaterThan(17 * 6));
  });
}
