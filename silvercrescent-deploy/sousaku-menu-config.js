/**
 * =========================================================================
 *  創作エリア メニュー設定ファイル（サクラエディタで直接編集OK）
 * =========================================================================
 *
 * 【編集方法】
 *  1. このファイル (sousaku-menu-config.js) をサクラエディタで開きます。
 *     ※ 文字コードは「UTF-8（BOMなし）」のまま保存してください。
 *  2. 下の title / description / href / actionLabel などを書き換えて保存します。
 *  3. サーバへこの sousaku-menu-config.js だけをアップロードすれば即反映されます。
 *     （TypeScript の再ビルドは不要です！）
 *
 * 【リンク先 (href) の書き方】
 *  - "./index.html"                  : 同階層の SILVER CRESCENT メニューへ戻る
 *  - "./uranai.html"                 : 同階層の 占いエリア メニューへ移動
 *  - "../"                           : 1つ上のフォルダ（BON CRESCENT トップ）へ戻る
 *  - "./sousaku-01/"                 : silvercrescent 内のサブフォルダへ移動
 *  - "https://example.com/"          : 外部サイトへ移動
 *  - "#" または ""                   : 準備中扱い（クリックしても移動せず通知を表示）
 *
 * 【カードを増減したい場合】
 *  - items の中の { ... }, のブロックをコピーして増やす／消すだけでOKです。
 *  - 基本は横4列 × 2段 = 計8枚で美しく揃うレイアウトです。
 */
window.SOUSAKU_MENU_CONFIG = {
  // ヘッダー・フッターのテキスト
  eyebrow: "Where Every Page Sparks a New Star.",
  siteTitle: "Books Universe",
  subtitle: "一冊の本は、まだ見ぬ新しい世界\nあなたの心を動かす次の一冊に出会う場所",
  footerText: "© 2026 Books Universe — SILVER CRESCENT Creative Navigation",

  // タイトル下部のタグメニュー（サクラエディタで編集可能）
  // タイトル下部のタグメニュー（サクラエディタで編集可能）
  pills: [
    { label: "ジャンル・カテゴリー", href: "./search.html?tab=genre", newTab: false },
    { label: "テーマ・気分で選ぶ", href: "./search.html?tab=mood", newTab: false },
    { label: "読了時間・ボリューム別", href: "./search.html?tab=time", newTab: false },
    { label: "ランキング / 殿堂入り", href: "./search.html?tab=ranking", newTab: false },
  ],


    // メインメニュー（横4列 × 2段 = 計8枚）
  items: [
    {
      title: "新着・注目の本",
      description: "2026年の話題作・受賞作20選",
      href: "./category.html?cat=new",
      actionLabel: "GO　→",
      newTab: false,
    },
    {
      title: "「ぺいじ」に聞いてみる",
      description: "あなたにぴったりの一冊を診断",
      href: "./bookworm.html",
      actionLabel: "GO　→",
      newTab: false,
    },
    {
      title: "小説・物語",
      description: "心を動かす最新・人気小説20選",
      href: "./category.html?cat=novel",
      actionLabel: "GO　→",
      newTab: false,
    },
    {
      title: "脚本・シナリオ",
      description: "名作ドラマ・映画・戯曲20選",
      href: "./category.html?cat=script",
      actionLabel: "GO　→",
      newTab: false,
    },
    {
      title: "詩・エッセイ",
      description: "心に寄り添う随筆・詩集20選",
      href: "./category.html?cat=essay",
      actionLabel: "GO　→",
      newTab: false,
    },
    {
      title: "暮らし・趣味",
      description: "毎日を整える実用・趣味本20選",
      href: "./category.html?cat=life",
      actionLabel: "GO　→",
      newTab: false,
    },
    {
      title: "ミステリー",
      description: "一気読み必至の推理・謎解き20選",
      href: "./category.html?cat=mystery",
      actionLabel: "GO　→",
      newTab: false,
    },
    {
      title: "ビジネス",
      description: "思考と習慣を磨く話題書20選",
      href: "./category.html?cat=business",
      actionLabel: "GO　→",
      newTab: false,
    },
  ],

};
