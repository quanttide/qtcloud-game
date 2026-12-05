import 'dart:convert';

import 'package:shared_preferences/shared_preferences.dart';

import 'checklist_data.dart';

/// 一个项目一份清点单，存本机（Web 即浏览器 localStorage），键 `checklist:<项目名>`。
class ChecklistStore {
  ChecklistStore(this.project);

  final String project;

  final Map<String, CheckAnswer> answers = {};
  final Set<String> checked = {};

  static final List<CheckItem> items = [
    for (final group in kGroups) ...group.items,
  ];

  String get _key => 'checklist:$project';

  int get total => items.length;

  int get done => items.where((item) => checked.contains(item.id)).length;

  bool get complete => done == total;

  /// 还差哪几项，按分组顺序取标题。
  List<CheckItem> get pending =>
      items.where((item) => !checked.contains(item.id)).toList();

  CheckAnswer answerOf(String id) => answers[id] ?? const CheckAnswer();

  bool canCheckItem(CheckItem item) => canCheck(item, answerOf(item.id));

  Future<void> load() async {
    final prefs = await SharedPreferences.getInstance();
    final raw = prefs.getString(_key);
    answers.clear();
    checked.clear();
    if (raw == null) return;
    final data = jsonDecode(raw) as Map<String, dynamic>;
    for (final entry in data.entries) {
      final item = entry.value as Map<String, dynamic>;
      answers[entry.key] = CheckAnswer.fromJson(item);
      if (item['checked'] == true) checked.add(entry.key);
    }
    // 勾了但此刻不满足条件的（如证据被清空）自动退勾，门禁不留旧账。
    checked.removeWhere((id) {
      final item = items.firstWhere((i) => i.id == id);
      return !canCheck(item, answerOf(id));
    });
  }

  Future<void> save() async {
    final prefs = await SharedPreferences.getInstance();
    final data = <String, dynamic>{
      for (final item in items)
        item.id: {
          ...answerOf(item.id).toJson(),
          'checked': checked.contains(item.id),
        },
    };
    await prefs.setString(_key, jsonEncode(data));
  }

  Future<void> setAnswer(String id, CheckAnswer answer) async {
    answers[id] = answer;
    final item = items.firstWhere((i) => i.id == id);
    if (!canCheck(item, answer)) checked.remove(id);
    await save();
  }

  Future<void> setChecked(String id, bool on) async {
    final item = items.firstWhere((i) => i.id == id);
    if (on) {
      if (!canCheck(item, answerOf(id))) return;
      checked.add(id);
    } else {
      checked.remove(id);
    }
    await save();
  }

  Future<void> reset() async {
    answers.clear();
    checked.clear();
    final prefs = await SharedPreferences.getInstance();
    await prefs.remove(_key);
  }

  /// 导出的整单：三问齐全的项列全，未勾项写「待办」，交给下一段。
  String exportMarkdown() {
    final buffer = StringBuffer()
      ..writeln('# 上线前资产清点 · $project')
      ..writeln()
      ..writeln('进度：$done / $total${complete ? '（可提审）' : '（未满，禁止提审）'}')
      ..writeln();
    for (final group in kGroups) {
      buffer
        ..writeln('## ${group.name}')
        ..writeln()
        ..writeln('| 结论 | 条目 | 哪来的 | 许可是什么 | 证据在哪 |')
        ..writeln('| --- | --- | --- | --- | --- |');
      for (final item in group.items) {
        final answer = answerOf(item.id);
        final verdict = checked.contains(item.id) ? '✓' : '待办';
        buffer.writeln(
            '| $verdict | ${item.title} | ${answer.source} | ${answer.license} | ${answer.evidence} |');
      }
      buffer.writeln();
    }
    return buffer.toString();
  }
}
