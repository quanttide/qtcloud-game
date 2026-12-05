/// 上线前资产清点单：17 项 5 组，模板来自量潮游戏研发案例页
/// `docs/gallery/accept/asset-checklist.html`。案例页第六节「证据存档」是留档规则，不是条目。
library;

class CheckItem {
  const CheckItem(this.id, this.title, this.how, {this.red = false});

  /// 与案例页 `data-k` 一致，换平台也不变。
  final String id;
  final String title;
  final String how;

  /// 红灯项：来源存疑（BGM），证据必须填到文件或链接，不接受口头确认。
  final bool red;
}

class CheckGroup {
  const CheckGroup(this.name, this.items);

  final String name;
  final List<CheckItem> items;
}

const kGroups = <CheckGroup>[
  CheckGroup('代码与依赖', [
    CheckItem('c1', '代码是自研的，或已获得明确授权',
        '复用了别人的代码段？留出处记录（链接 + 日期 + 许可）。'),
    CheckItem('c2', '每个第三方库的 LICENSE 已确认可商用',
        'MIT / Apache / BSD 可商用；GPL 系会让整个衍生作品被迫开源——商用闭源项目禁用。'),
    CheckItem('c3', '没有复制来路不明的代码片段',
        'AI 生成 + 手抄混合的代码，保留 git 历史作为创作证据。'),
  ]),
  CheckGroup('美术素材', [
    CheckItem('a1', '所有图片是自制，或有明确许可',
        '自制最干净；素材站下载的，确认许可类型再存档。'),
    CheckItem('a2', '没有从百度图片 / 谷歌图片直接搜图使用',
        '搜到的图默认有主，直接用 = 侵权。要素材就去免费可商用库（Unsplash、Pixabay 等，CC0）。'),
    CheckItem('a3', '没有使用他人的 Logo、品牌 IP、知名角色形象',
        '吉祥物、角色也要查——别画成某个现成 IP 的样子。'),
    CheckItem('a4', 'emoji 图标确认渲染方式',
        '系统 emoji 由用户设备渲染，无版权问题；引入 emoji 图片包则要查许可。'),
  ]),
  CheckGroup('字体', [
    CheckItem('f1', '没有打包任何字体文件（.woff / .ttf / .otf）',
        '搜项目里的 @font-face 和字体文件引用。打包 = 分发字体文件，需要授权。'),
    CheckItem('f2', '只使用系统字体栈（font-family 声明设备字体）',
        '调用用户设备上已装的字体、不分发文件，属于低风险做法。'),
    CheckItem('f3', '如果必须打包字体：选可商用字库并保留 LICENSE',
        '可商用：思源黑体 / Noto 系列 / 阿里普惠体 / OPPO Sans。每款附带它的 LICENSE 文件进仓库。'),
  ]),
  CheckGroup('音乐与音效', [
    CheckItem('m1', '确认 BGM 来源（问当年做的人 / 翻记录）',
        '文件元数据已被 FFmpeg 处理剥掉，只能靠回忆：自制？素材库？还是随手下的？',
        red: true),
    CheckItem('m2', '自制 / 委托 → 确认权属条款',
        '外包约稿的，合同里要有「著作权归甲方」；口头约稿补一份书面权属确认。',
        red: true),
    CheckItem('m3', '素材库来源 → 存档下载页 + 许可证截图',
        'CC0 可商用免署名；CC-BY 可用但必须在商店简介或游戏内制作名单署名。',
        red: true),
    CheckItem('m4', '来源查不清 → 替换为 CC0 音乐',
        'Pixabay Music / Freesound，找轻松爵士或 Lo-fi 曲风。保持文件名不变，代码零改动，十分钟完成。',
        red: true),
  ]),
  CheckGroup('图标、商店物料', [
    CheckItem('i1', 'favicon / App 图标是自制的',
        '图标库（iconfont 等）下载的要确认授权范围——部分图标库仅限个人。'),
    CheckItem('i2', '商店截图只用自己游戏的画面',
        '宣传图里若加了网图、明星、IP 元素，同样按美术素材的规则查。'),
    CheckItem('i3', '游戏名没有和现有作品重名 / 攀附',
        '提审前在 TapTap 搜索框把游戏名搜一遍，重名会被打回。'),
  ]),
];

/// 回答：哪来的、许可是什么、证据在哪——缺一不许勾。
class CheckAnswer {
  const CheckAnswer({this.source = '', this.license = '', this.evidence = ''});

  final String source;
  final String license;
  final String evidence;

  CheckAnswer copyWith({String? source, String? license, String? evidence}) =>
      CheckAnswer(
        source: source ?? this.source,
        license: license ?? this.license,
        evidence: evidence ?? this.evidence,
      );

  bool get filled =>
      source.trim().isNotEmpty && license.trim().isNotEmpty && evidence.trim().isNotEmpty;

  Map<String, dynamic> toJson() =>
      {'source': source, 'license': license, 'evidence': evidence};

  static CheckAnswer fromJson(Map<String, dynamic> json) => CheckAnswer(
        source: json['source'] as String? ?? '',
        license: json['license'] as String? ?? '',
        evidence: json['evidence'] as String? ?? '',
      );
}

/// 能不能勾：三问齐全；红灯项的证据还要落到文件或链接（含 `/` 或 `://`）。
bool canCheck(CheckItem item, CheckAnswer answer) {
  if (!answer.filled) return false;
  if (!item.red) return true;
  final evidence = answer.evidence.trim();
  return evidence.contains('/') || evidence.contains('://');
}
