import 'package:flutter/material.dart';
import 'package:flutter/services.dart';

import 'checklist_data.dart';
import 'checklist_store.dart';

/// alpha 只做验收段：一个项目一张清点单。
const kProject = 'qtgame-tycoon';

void main() {
  runApp(const QtcloudGameStudioApp());
}

class QtcloudGameStudioApp extends StatelessWidget {
  const QtcloudGameStudioApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: '量潮游戏云 · 工作台',
      theme: ThemeData(
        colorScheme: ColorScheme.fromSeed(seedColor: Colors.indigo),
        useMaterial3: true,
      ),
      home: ChecklistPage(store: ChecklistStore(kProject)),
    );
  }
}

class ChecklistPage extends StatefulWidget {
  const ChecklistPage({super.key, required this.store});

  final ChecklistStore store;

  @override
  State<ChecklistPage> createState() => _ChecklistPageState();
}

class _ChecklistPageState extends State<ChecklistPage> {
  bool loading = true;

  /// 重置后自增，让所有条目重建、输入框清空。
  int epoch = 0;

  ChecklistStore get store => widget.store;

  @override
  void initState() {
    super.initState();
    store.load().then((_) {
      if (mounted) setState(() => loading = false);
    });
  }

  void refresh() => setState(() {});

  Future<void> exportSheet() async {
    final markdown = store.exportMarkdown();
    await showDialog<void>(
      context: context,
      builder: (context) => AlertDialog(
        title: const Text('清点单（Markdown）'),
        content: SizedBox(
          width: 640,
          child: SingleChildScrollView(child: SelectableText(markdown)),
        ),
        actions: [
          TextButton(
            onPressed: () async {
              await Clipboard.setData(ClipboardData(text: markdown));
              if (context.mounted) Navigator.pop(context);
            },
            child: const Text('复制'),
          ),
        ],
      ),
    );
  }

  @override
  Widget build(BuildContext context) {
    final done = store.done;
    final total = store.total;
    return Scaffold(
      appBar: AppBar(
        title: const Text('量潮游戏云 · 工作台'),
        actions: [
          TextButton(
            onPressed: () async {
              await store.reset();
              setState(() {
                epoch++;
                refresh();
              });
            },
            child: const Text('重置勾选'),
          ),
          const SizedBox(width: 8),
        ],
      ),
      body: loading
          ? const Center(child: CircularProgressIndicator())
          : Center(
              child: ConstrainedBox(
                constraints: const BoxConstraints(maxWidth: 860),
                child: ListView(
                  padding: const EdgeInsets.fromLTRB(16, 8, 16, 24),
                  children: [
                    _Header(project: kProject, done: done, total: total),
                    for (final group in kGroups)
                      _GroupCard(
                        key: ValueKey('${group.name}-$epoch'),
                        group: group,
                        store: store,
                        onChanged: refresh,
                      ),
                  ],
                ),
              ),
            ),
      bottomNavigationBar: _GateBar(
        done: done,
        total: total,
        pending: store.pending,
        onExport: exportSheet,
      ),
    );
  }
}

class _Header extends StatelessWidget {
  const _Header({required this.project, required this.done, required this.total});

  final String project;
  final int done;
  final int total;

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);
    final ratio = total == 0 ? 0.0 : done / total;
    return Card(
      margin: const EdgeInsets.only(bottom: 12),
      child: Padding(
        padding: const EdgeInsets.fromLTRB(16, 14, 16, 16),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Text('上线前资产清点 · $project', style: theme.textTheme.titleMedium),
            const SizedBox(height: 4),
            Text(
              '发行前最后一关：逐项回答「哪来的、许可是什么、证据在哪」，全部勾完才放行提审。',
              style: theme.textTheme.bodySmall,
            ),
            const SizedBox(height: 12),
            LinearProgressIndicator(value: ratio, minHeight: 8),
            const SizedBox(height: 6),
            Text('已完成 $done / $total', style: theme.textTheme.bodySmall),
          ],
        ),
      ),
    );
  }
}

class _GroupCard extends StatelessWidget {
  const _GroupCard({
    super.key,
    required this.group,
    required this.store,
    required this.onChanged,
  });

  final CheckGroup group;
  final ChecklistStore store;
  final VoidCallback onChanged;

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);
    return Card(
      margin: const EdgeInsets.only(bottom: 12),
      child: Padding(
        padding: const EdgeInsets.fromLTRB(12, 12, 12, 4),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Padding(
              padding: const EdgeInsets.symmetric(horizontal: 4),
              child: Text(group.name, style: theme.textTheme.titleSmall),
            ),
            const SizedBox(height: 4),
            for (final item in group.items)
              _ItemTile(
                key: ValueKey(item.id),
                item: item,
                store: store,
                onChanged: onChanged,
              ),
          ],
        ),
      ),
    );
  }
}

class _ItemTile extends StatefulWidget {
  const _ItemTile({
    super.key,
    required this.item,
    required this.store,
    required this.onChanged,
  });

  final CheckItem item;
  final ChecklistStore store;
  final VoidCallback onChanged;

  @override
  State<_ItemTile> createState() => _ItemTileState();
}

class _ItemTileState extends State<_ItemTile> {
  bool expanded = false;

  CheckAnswer get answer => widget.store.answerOf(widget.item.id);

  bool get checked => widget.store.checked.contains(widget.item.id);

  bool get ready => widget.store.canCheckItem(widget.item);

  void update(CheckAnswer next) {
    widget.store.setAnswer(widget.item.id, next).then((_) {
      widget.onChanged();
      if (mounted) setState(() {});
    });
  }

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);
    final item = widget.item;
    final missing = [
      if (answer.source.trim().isEmpty) '哪来的',
      if (answer.license.trim().isEmpty) '许可',
      if (answer.evidence.trim().isEmpty) '证据',
    ];
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        InkWell(
          // 行内点击只管展开；语义树交给复选框与「填写三问」按钮，读屏与自动化都点得动。
          excludeFromSemantics: true,
          onTap: () => setState(() => expanded = !expanded),
          child: Padding(
            padding: const EdgeInsets.symmetric(vertical: 6),
            child: Row(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Checkbox(
                  value: checked,
                  onChanged: ready
                      ? (on) {
                          widget.store.setChecked(item.id, on ?? false).then((_) {
                            widget.onChanged();
                            if (mounted) setState(() {});
                          });
                        }
                      : null,
                ),
                const SizedBox(width: 4),
                Expanded(
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Row(
                        children: [
                          if (item.red)
                            const Padding(
                              padding: EdgeInsets.only(right: 6),
                              child: Text('红灯',
                                  style: TextStyle(
                                      fontSize: 11,
                                      color: Color(0xFFB3261E),
                                      fontWeight: FontWeight.w600)),
                            ),
                          Expanded(
                            child: Text(item.title,
                                style: theme.textTheme.bodyMedium?.copyWith(
                                    fontWeight:
                                        checked ? FontWeight.w600 : FontWeight.w400)),
                          ),
                        ],
                      ),
                      const SizedBox(height: 2),
                      Text(item.how, style: theme.textTheme.bodySmall),
                      if (!checked && missing.length < 3)
                        Padding(
                          padding: const EdgeInsets.only(top: 2),
                          child: Text(
                            missing.isEmpty
                                ? (item.red ? '红灯项：证据要填到文件或链接' : '三问齐全，可勾')
                                : '还缺：${missing.join(' / ')}',
                            style: theme.textTheme.bodySmall?.copyWith(
                              color: missing.isEmpty
                                  ? const Color(0xFF2E6B30)
                                  : theme.colorScheme.error,
                            ),
                          ),
                        ),
                    ],
                  ),
                ),
                IconButton(
                  tooltip: '填写三问',
                  visualDensity: VisualDensity.compact,
                  icon: Icon(expanded ? Icons.expand_less : Icons.expand_more, size: 20),
                  onPressed: () => setState(() => expanded = !expanded),
                ),
              ],
            ),
          ),
        ),
        if (expanded)
          Padding(
            padding: const EdgeInsets.only(left: 40, right: 8, bottom: 8),
            child: Column(
              children: [
                _AnswerField(
                  label: '哪来的',
                  hint: '自制 / 素材站 / 委托，写清出处',
                  value: answer.source,
                  onChanged: (v) => update(answer.copyWith(source: v)),
                ),
                _AnswerField(
                  label: '许可是什么',
                  hint: 'CC0 / MIT / 自有著作权 / 商用授权',
                  value: answer.license,
                  onChanged: (v) => update(answer.copyWith(license: v)),
                ),
                _AnswerField(
                  label: '证据在哪',
                  hint: item.red ? '文件路径或链接，如 assets-clearance/music/x.png' : '存档路径或链接',
                  value: answer.evidence,
                  onChanged: (v) => update(answer.copyWith(evidence: v)),
                ),
              ],
            ),
          ),
        const Divider(height: 1),
      ],
    );
  }
}

class _AnswerField extends StatelessWidget {
  const _AnswerField({
    required this.label,
    required this.hint,
    required this.value,
    required this.onChanged,
  });

  final String label;
  final String hint;
  final String value;
  final ValueChanged<String> onChanged;

  @override
  Widget build(BuildContext context) {
    return Padding(
      padding: const EdgeInsets.only(top: 8),
      child: TextFormField(
        initialValue: value,
        decoration: InputDecoration(
          isDense: true,
          labelText: label,
          hintText: hint,
          border: const OutlineInputBorder(),
        ),
        onChanged: onChanged,
      ),
    );
  }
}

class _GateBar extends StatelessWidget {
  const _GateBar({
    required this.done,
    required this.total,
    required this.pending,
    required this.onExport,
  });

  final int done;
  final int total;
  final List<CheckItem> pending;
  final VoidCallback onExport;

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);
    final complete = done == total;
    return Material(
      elevation: 8,
      child: SafeArea(
        top: false,
        child: Padding(
          padding: const EdgeInsets.fromLTRB(16, 10, 16, 10),
          child: Row(
            children: [
              Expanded(
                child: Text(
                  complete
                      ? '$done / $total 全过，可以提审'
                      : '$done / $total，还差 ${pending.length} 项',
                  style: theme.textTheme.bodySmall?.copyWith(
                    color: complete ? const Color(0xFF2E6B30) : theme.colorScheme.error,
                  ),
                ),
              ),
              FilledButton(
                onPressed: complete ? onExport : null,
                child: Text(complete ? '导出清点单' : '提审入口（锁）'),
              ),
            ],
          ),
        ),
      ),
    );
  }
}
