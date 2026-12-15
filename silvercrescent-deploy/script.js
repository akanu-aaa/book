const searchBookData = {
  genre: {
    title: "ジャンル・カテゴリー",
    desc: "小説・ミステリー・ビジネス・教養など、多彩なジャンルから最新の話題作20冊を厳選しました。",
    books: [
      { rank: 1, tag: "文芸・小説", title: "イン・ザ・メガチャーチ", author: "朝井 リョウ", comment: "2026年本屋大賞受賞。SNS時代の「推し活」と「界隈」の熱狂と光影を3つの視点から描く傑作長編。" },
      { rank: 2, tag: "文芸・長編", title: "夏帆 The Tale of KAHO", author: "村上 春樹", comment: "26歳の絵本作家・夏帆をめぐる奇妙で静謐な物語。世界中の読者を魅了する最新長編。" },
      { rank: 3, tag: "本格ミステリー", title: "失われた貌", author: "櫻田 智也", comment: "『このミステリーがすごい！2026』国内編1位。人間ドラマと緻密な謎解きが交差する警察小説。" },
      { rank: 4, tag: "ビジネス・経済", title: "億までの人 億からの人", author: "田中 渓", comment: "ビジネス書グランプリ2026総合グランプリ。資産と視座を広げるための思考と行動の法則。" },
      { rank: 5, tag: "青春小説", title: "成瀬は都を駆け抜ける", author: "宮島 未奈", comment: "累計250万部突破の大人気『成瀬』シリーズ完結編。京都を舞台に成瀬あかりが駆け抜ける。" },
      { rank: 6, tag: "ホラー・謎解き", title: "変な地図", author: "雨穴", comment: "2026年上半期フィクション1位。奇妙な地図に隠された違和感を紐解くモキュメンタリー・ミステリー。" },
      { rank: 7, tag: "社会・ヒューマン", title: "暁星", author: "湊 かなえ", comment: "信仰と家族の愛憎を圧倒的な筆致で描き切り、深い余韻を残す社会派長編小説。" },
      { rank: 8, tag: "海外翻訳小説", title: "空、はてしない青", author: "メリッサ・ダ・コスタ", comment: "2026年本屋大賞翻訳小説部門1位。人生の再生と旅路を瑞々しく描いた感動作。" },
      { rank: 9, tag: "教養・人文", title: "考察する若者たち", author: "三宅 香帆", comment: "なぜ今「考察」が求められるのか？現代のエンタメ消費と若者心理を鮮やかに読み解く新書。" },
      { rank: 10, tag: "組織・仕事術", title: "冒険する組織のつくりかた", author: "安斎 勇樹", comment: "管理型組織から抜け出し、個人の創造性と好奇心を引き出す5つの思考法を解説。" },
      { rank: 11, tag: "医療・人間ドラマ", title: "エピクロスの処方箋", author: "夏川 草介", comment: "命と向き合う医師たちの葛藤と希望を温かく描く、シリーズ最新作。" },
      { rank: 12, tag: "エンターテインメント", title: "殺し屋の営業術", author: "野宮 有", comment: "トップ営業マンの交渉術が裏社会で炸裂する、痛快クライム・エンターテインメント。" },
      { rank: 13, tag: "文学・小説", title: "熟柿", author: "佐藤 正午", comment: "2026年本屋大賞2位。罪と記憶、そして歳月の重みを静かに問いかける長編小説。" },
      { rank: 14, tag: "歴史・短編集", title: "カフェーの帰り道", author: "嶋津 輝", comment: "第174回直木賞受賞作。大正〜昭和初期の下町を舞台に、働く女性たちの日常を描く連作短編。" },
      { rank: 15, tag: "お金・教養", title: "お金の不安という幻想", author: "田内 学", comment: "数字だけでは消えない将来への不安の正体を解き明かし、お金と社会の本質を問う一冊。" },
      { rank: 16, tag: "日常ミステリー", title: "探偵小石は恋しない", author: "森 バジル", comment: "恋に不器用な探偵と個性豊かな依頼人たちが織りなす、軽快で温かなミステリー。" },
      { rank: 17, tag: "エッセイ", title: "虚弱に生きる", author: "絶対に終電を逃さない女", comment: "体力のなさと向き合いながら現代を生き抜く知恵をユーモアたっぷりに綴った話題作。" },
      { rank: 18, tag: "海外スリラー", title: "ハウスメイド", author: "フリーダ・マクファデン", comment: "富裕層の屋敷で働く家政婦が目撃した秘密とは。二転三転する展開が止まらない心理スリラー。" },
      { rank: 19, tag: "自己成長・習慣", title: "すごい習慣大百科", author: "堀田 秀吾", comment: "2026年上半期総合ベストセラー1位。世界中の研究論文から112個の科学的習慣を網羅。" },
      { rank: 20, tag: "青春・小説", title: "青天", author: "若林 正恭", comment: "青春期の痛みと熱量を真っ直ぐに描き出し、大きな反響を呼んだ初の長編小説。" }
    ]
  },

  mood: {
    title: "テーマ・気分で選ぶ",
    desc: "「元気を出したい」「泣きたい」「非日常に浸りたい」など、今の気分に寄り添う20冊です。",
    books: [
      { rank: 1, tag: "元気・前向きになる", title: "成瀬は天下を取りにいく", author: "宮島 未奈", comment: "周囲の目を気にせず突き進む主人公の姿に、読後思わず笑顔と勇気が湧いてくる一冊。" },
      { rank: 2, tag: "心に沁みる・泣ける", title: "星を編む", author: "凪良 ゆう", comment: "愛と再生の物語『汝、星のごとく』のその後を描く、静かで深い感動に包まれる連作集。" },
      { rank: 3, tag: "ゾクゾク・スリル", title: "変な家", author: "雨穴", comment: "日常のすぐ隣にある違和感が恐怖へと変わる。夜更かしして一気に読みたくなる体験型ミステリー。" },
      { rank: 4, tag: "知的好奇心を満たす", title: "なぜ働いていると本が読めなくなるのか", author: "三宅 香帆", comment: "読書と労働の歴史を辿り、情報過多の現代で「自分の時間」を取り戻すヒントをくれる本。" },
      { rank: 5, tag: "優しく癒やされる", title: "ありか", author: "瀬尾 まいこ", comment: "人と人とのささやかな繋がりが心を解きほぐす、温もりあふれるヒューマンドラマ。" },
      { rank: 6, tag: "人生を見つめ直す", title: "世界の果てのカフェ", author: "ジョン・ストレルキー", comment: "迷い込んだカフェのメニューに書かれた「3つの質問」を通して、自分の生き方を問い直す物語。" },
      { rank: 7, tag: "圧倒的没入感", title: "PRIZE―プライズ―", author: "村山 由佳", comment: "文学賞をめぐる作家の執念と情熱を赤裸々に描き、ページをめくる手が止まらなくなる一冊。" },
      { rank: 8, tag: "ほっと一息つく", title: "中年に飽きた夜は", author: "益田 ミリ", comment: "日々の小さな揺らぎや年齢を重ねる愛おしさを、優しい視点で切り取ったコミックエッセイ。" },
      { rank: 9, tag: "心を整える", title: "なんにもしない。「余白」という最高の習慣", author: "檸檬", comment: "忙しさに追われる毎日に「時間・心・環境」の余白をつくり、軽やかに生きるコツを提案。" },
      { rank: 10, tag: "食欲をそそる", title: "BUTTER", author: "柚木 麻子", comment: "濃厚なバター料理と女性の欲望・自立を鮮烈に描き、世界中で大ヒットを記録した長編。" },
      { rank: 11, tag: "スカッと痛快", title: "さよならジャバウォック", author: "伊坂 幸太郎", comment: "巧妙な伏線と軽妙な会話劇が冴えわたる、読後感爽やかなエンターテインメント小説。" },
      { rank: 12, tag: "旅に出たくなる", title: "旅して学ぶ台湾", author: "栖来 ひかり", comment: "街歩きや歴史・食文化を通して、台湾の奥深い魅力を味わえる知的な旅の案内書。" },
      { rank: 13, tag: "夜にじっくり浸る", title: "夜と霧の誘拐", author: "笠井 潔", comment: "第26回本格ミステリ大賞受賞作。重厚な哲学対話と本格ミステリーの謎解きが融合した大作。" },
      { rank: 14, tag: "自分を好きになる", title: "いつも機嫌よくいられる本", author: "有川 真由美", comment: "感情に振り回されず、毎日の小さな幸せに気づくための29のシンプルな習慣。" },
      { rank: 15, tag: "切ない余韻に浸る", title: "汝、星のごとく", author: "凪良 ゆう", comment: "瀬戸内の島で出会った二人の15年間の軌跡。選択と愛の重みに胸が締め付けられる名作。" },
      { rank: 16, tag: "背中を押される", title: "人は話し方が9割 2", author: "永松 茂久", comment: "人間関係の緊張をほぐし、相手と心地よくコミュニケーションをとるための実践的アドバイス。" },
      { rank: 17, tag: "不思議な世界観", title: "ナミヤ雑貨店の奇蹟", author: "東野 圭吾", comment: "過去と現在が手紙で繋がる雑貨店を舞台にした、温かい奇跡と伏線回収の物語。" },
      { rank: 18, tag: "言葉の力を味わう", title: "生きる言葉", author: "俵 万智", comment: "歌人ならではの瑞々しい感性で、日常の言葉の奥深さと表現の楽しさを綴るエッセイ。" },
      { rank: 19, tag: "静かな感動", title: "生きとるわ", author: "又吉 直樹", comment: "不器用ながらも懸命に日々を生きる人々の姿を、独特のユーモアと哀愁で描く長編。" },
      { rank: 20, tag: "純文学の深淵", title: "叫び", author: "畠山 丑雄", comment: "第174回芥川賞受賞作。現代の孤独と声にならない想いを鋭い文体で刻みつけた注目作。" }
    ]
  }
  ,

  time: {
    title: "読了時間・ボリューム別",
    desc: "スキマ時間でサクッと読める短編集から、週末にじっくり浸りたい長編までボリューム別に選びました。",
    books: [
      { rank: 1, tag: "約30〜60分・軽快", title: "100日後に英語がものになる 1日10分ネイティブ英語書き写し", author: "監修・編集部", comment: "1日10分から気軽に取り組める構成で、忙しい合間でも達成感を味わえる実用書。" },
      { rank: 2, tag: "約1〜2時間・短編", title: "カフェーの帰り道", author: "嶋津 輝", comment: "1話ごとに完結する連作短編集なので、寝る前の30分や通勤時間にも読みやすい一冊。" },
      { rank: 3, tag: "約1〜2時間・図解", title: "すごい習慣大百科", author: "堀田 秀吾", comment: "1項目見開き完結でどこからでも読めるため、移動中のスキマ時間読書に最適。" },
      { rank: 4, tag: "約2時間・一気読み", title: "変な地図", author: "雨穴", comment: "会話形式と地図・図面が豊富でテンポが非常に良く、読み始めたら2時間ほどで一気に読破できる。" },
      { rank: 5, tag: "約2時間・エッセイ", title: "虚弱に生きる", author: "絶対に終電を逃さない女", comment: "軽妙な語り口と共感性の高いエピソードで、休日午後のリラックスタイムにぴったり。" },
      { rank: 6, tag: "約2〜3時間・中編", title: "成瀬は天下を取りにいく", author: "宮島 未奈", comment: "全6編の連作構成でテンポ抜群。読書初心者でも数時間で楽しく読み切れるボリューム。" },
      { rank: 7, tag: "約2〜3時間・新書", title: "考察する若者たち", author: "三宅 香帆", comment: "論理が明快で章立てが整理されており、週末のカフェで一気に読み通せる新書サイズ。" },
      { rank: 8, tag: "約3時間・エンタメ", title: "殺し屋の営業術", author: "野宮 有", comment: "スピード感あふれる展開と痛快な駆け引きで、ページをめくる手が止まらない中編。" },
      { rank: 9, tag: "約3〜4時間・ミステリ", title: "一次元の挿し木", author: "松下 龍之介", comment: "2026年上半期文庫1位。緻密な謎解きとテンポの良さで週末に一気読みできる話題作。" },
      { rank: 10, tag: "約3〜4時間・小説", title: "星を編む", author: "凪良 ゆう", comment: "3つの中編からなる物語集。週末に1編ずつじっくり噛み締めながら読むのがおすすめ。" },
      { rank: 11, tag: "約4時間・ビジネス", title: "冒険する組織のつくりかた", author: "安斎 勇樹", comment: "図解と具体例が豊富で、メモを取りながらじっくり学びたいビジネスパーソン向け。" },
      { rank: 12, tag: "約4〜5時間・長編", title: "暁星", author: "湊 かなえ", comment: "重厚なテーマながら構成力が抜群で、休日に腰を据えて没頭したい長編ミステリー。" },
      { rank: 13, tag: "約5時間・話題長編", title: "イン・ザ・メガチャーチ", author: "朝井 リョウ", comment: "多角的な視点が絡み合う読み応え十分の長編。読後に誰かと語り合いたくなるボリューム。" },
      { rank: 14, tag: "約5〜6時間・長編", title: "夏帆 The Tale of KAHO", author: "村上 春樹", comment: "独特の空気感と物語の奥行きを、数日かけてゆっくり味わいながら旅したい長編小説。" },
      { rank: 15, tag: "約5〜6時間・大作", title: "PRIZE―プライズ―", author: "村山 由佳", comment: "濃密な心理描写とドラマチックな展開で、週末の読書時間を贅沢に満たしてくれる一冊。" },
      { rank: 16, tag: "約6時間・人間ドラマ", title: "熟柿", author: "佐藤 正午", comment: "長い歳月を描く重厚なストーリー。登場人物の人生に寄り添いながらじっくり読みたい。" },
      { rank: 17, tag: "約6〜7時間・海外SF", title: "プロジェクト・ヘイル・メアリー（上・下）", author: "アンディ・ウィアー", comment: "2026年も文庫版が大ヒット。地球の危機に挑む宇宙での謎解きに没頭できる大作。" },
      { rank: 18, tag: "約7時間・本格大作", title: "夜と霧の誘拐", author: "笠井 潔", comment: "重厚な議論と精緻な謎解きが詰まった本格ミステリーの巨編。知的な体力を使う大作。" },
      { rank: 19, tag: "辞書的・長く使える", title: "本当の自由を手に入れる お金の大学 改訂版", author: "両＠リベ大学長", comment: "フルカラー図解で辞典のように手元に置き、必要な章を何度も読み返せる実用ボリューム。" },
      { rank: 20, tag: "少しずつ味わう随想", title: "道をひらく", author: "松下 幸之助", comment: "1編2ページの短い随想集。毎日1編ずつ、朝の習慣として長く手元に置ける名著。" }
    ]
  },

  ranking: {
    title: "ランキング / 殿堂入り",
    desc: "各賞受賞作や累計数百万部を超える不朽のロングセラーまで、絶対に外せない殿堂入りの20冊です。",
    books: [
      { rank: 1, tag: "2026年本屋大賞 1位", title: "イン・ザ・メガチャーチ", author: "朝井 リョウ", comment: "全国の書店員が「いま一番売りたい本」に選んだ2026年を代表する社会派長編。" },
      { rank: 2, tag: "2026年上半期 総合1位", title: "すごい習慣大百科", author: "堀田 秀吾", comment: "科学的根拠に基づく112の習慣をまとめた、2026年最も売れているベストセラー。" },
      { rank: 3, tag: "2026年上半期 文芸1位", title: "変な地図", author: "雨穴", comment: "発売直後から書店ランキングを席巻した、雨穴による新たなミステリーの話題作。" },
      { rank: 4, tag: "このミス2026 国内1位", title: "失われた貌", author: "櫻田 智也", comment: "ミステリーランキングを席巻した、緻密な構成と深い人間描写が光る傑作。" },
      { rank: 5, tag: "ビジネス書GP2026 大賞", title: "億までの人 億からの人", author: "田中 渓", comment: "ビジネスパーソンからの圧倒的支持を集め、2026年のビジネス書頂点に輝いた一冊。" },
      { rank: 6, tag: "第174回 直木賞受賞", title: "カフェーの帰り道", author: "嶋津 輝", comment: "時代を超えて愛される温かな筆致が高く評価された直木賞受賞作。" },
      { rank: 7, tag: "第174回 芥川賞受賞", title: "叫び", author: "畠山 丑雄", comment: "現代文学の新たな地平を切り拓いたとして絶賛された芥川賞受賞作。" },
      { rank: 8, tag: "翻訳小説部門 1位", title: "空、はてしない青", author: "メリッサ・ダ・コスタ", comment: "国境を超えて多くの読者の涙と共感を呼んだ、翻訳文学のベストセラー。" },
      { rank: 9, tag: "本屋大賞 歴代受賞作", title: "成瀬は天下を取りにいく", author: "宮島 未奈", comment: "完結作『成瀬は都を駆け抜ける』とともにランキング上位に君臨し続ける国民的青春小説。" },
      { rank: 10, tag: "不朽の知的生活バイブル", title: "思考の整理学", author: "外山 滋比古", comment: "2026年も文庫ランキング上位にランクインし続ける、東大・京大で最も読まれた殿堂入り名著。" },
      { rank: 11, tag: "本屋大賞 受賞作", title: "汝、星のごとく", author: "凪良 ゆう", comment: "映画化も話題となった、現代恋愛小説の金字塔ともいえるベストセラー。" },
      { rank: 12, tag: "2026年上半期 文庫1位", title: "一次元の挿し木", author: "松下 龍之介", comment: "『このミステリーがすごい！』大賞受賞作が文庫化され、再び大ヒットを記録。" },
      { rank: 13, tag: "世界累計300万部突破", title: "コンビニ人間", author: "村田 沙耶香", comment: "「普通」とは何かを問いかけ、世界40カ国以上で読み継がれる現代日本文学の代表作。" },
      { rank: 14, tag: "累計560万部突破", title: "道をひらく", author: "松下 幸之助", comment: "半世紀以上にわたり世代を超えて読み継がれる、人生の指針となる不朽の随想集。" },
      { rank: 15, tag: "世界累計200万部突破", title: "BUTTER", author: "柚木 麻子", comment: "日本国内のみならず海外でも翻訳版が大ヒットし、ロングセラーとして定着した名作。" },
      { rank: 16, tag: "世界的ロングセラー", title: "DIE WITH ZERO", author: "ビル・パーキンス", comment: "「お金を貯めること」から「経験に使うこと」へと価値観を転換させた名著。" },
      { rank: 17, tag: "第26回 本格ミステリ大賞", title: "夜と霧の誘拐", author: "笠井 潔", comment: "本格ミステリー史に刻まれる重厚なトリックとテーマ性を兼ね備えた受賞作。" },
      { rank: 18, tag: "自己啓発の殿堂入り", title: "嫌われる勇気", author: "岸見 一郎 / 古賀 史健", comment: "アドラー心理学を対話形式でわかりやすく伝え、10年以上売れ続ける国民的ベストセラー。" },
      { rank: 19, tag: "累計140万部突破", title: "本当の自由を手に入れる お金の大学 改訂版", author: "両＠リベ大学長", comment: "日本のマネーリテラシー教育の定番として不動の地位を築いた実用書。" },
      { rank: 20, tag: "100万部突破の話し方本", title: "頭のいい人が話す前に考えていること", author: "安達 裕哉", comment: "本質的な思考力とコミュニケーション術を説き、ビジネス書ランキングの常連となった一冊。" }
    ]
  }
};

let activeTab = "genre";
const grid = document.getElementById("bookGrid");
const currentTitle = document.getElementById("currentTitle");
const currentDesc = document.getElementById("currentDesc");
const searchInput = document.getElementById("searchInput");
const pillButtons = document.querySelectorAll(".pill-btn");

function renderBooks() {
  const data = searchBookData[activeTab];
  const keyword = searchInput.value.trim().toLowerCase();

  currentTitle.textContent = data.title;
  currentDesc.textContent = data.desc;
  grid.innerHTML = "";

  const filtered = data.books.filter(book =>
    book.title.toLowerCase().includes(keyword) ||
    book.author.toLowerCase().includes(keyword) ||
    book.tag.toLowerCase().includes(keyword) ||
    book.comment.toLowerCase().includes(keyword)
  );

  if (filtered.length === 0) {
    const empty = document.createElement("p");
    empty.className = "empty-msg";
    empty.textContent = "該当する本が見つかりませんでした。別のキーワードでお試しください。";
    grid.appendChild(empty);
    return;
  }

  filtered.forEach(book => {
    const query = encodeURIComponent(book.title + " " + book.author + " 本");
    const searchUrl = "https://google.com" + query;

    const card = document.createElement("article");
    card.className = "book-card";

    const badge = document.createElement("span");
    badge.className = "rank-badge";
    badge.textContent = "#" + book.rank;

    const tag = document.createElement("span");
    tag.className = "book-tag";
    tag.textContent = book.tag;

    const title = document.createElement("h2");
    title.className = "book-title";
    title.textContent = book.title;

    const author = document.createElement("p");
    author.className = "book-author";
    author.textContent = book.author;

    const comment = document.createElement("p");
    comment.className = "book-comment";
    comment.textContent = book.comment;

    const link = document.createElement("a");
    link.className = "book-link";
    link.href = searchUrl;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.innerHTML = "<span>この本を調べる</span><span>GO →</span>";

    card.append(badge, tag, title, author, comment, link);
    grid.appendChild(card);
  });
}

function switchTab(tabKey) {
  if (!searchBookData[tabKey]) return;
  activeTab = tabKey;
  pillButtons.forEach(btn => {
    btn.classList.toggle("active", btn.dataset.tab === tabKey);
  });
  renderBooks();
}

pillButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    searchInput.value = "";
    switchTab(btn.dataset.tab);
  });
});

searchInput.addEventListener("input", renderBooks);

const params = new URLSearchParams(window.location.search);
const initialTab = params.get("tab");
switchTab(initialTab || "genre");
