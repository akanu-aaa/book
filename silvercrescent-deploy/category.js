// 7カテゴリーのデータ格納オブジェクト
const categoryData = {
  new: {
    title: "新着・注目の本",
    desc: "2026年の受賞作・話題作・ベストセラーをジャンル横断で20冊ピックアップしました。",
    books: [
      { rank: 1, tag: "2026年本屋大賞", title: "イン・ザ・メガチャーチ", author: "朝井 リョウ", comment: "SNS時代の「推し活」と「界隈」の熱狂と光影を3つの視点から描く傑作長編。" },
      { rank: 2, tag: "大人気シリーズ完結", title: "成瀬は都を駆け抜ける", author: "宮島 未奈", comment: "累計250万部突破の『成瀬』シリーズ完結作。京都大学へ進学した成瀬あかりの新たな奮闘記。" },
      { rank: 3, tag: "2026年本屋大賞2位", title: "熟柿", author: "佐藤 正午", comment: "一度の過ちから転落した女性の歳月と再生を圧倒的な筆致で描く感動作。" },
      { rank: 4, tag: "2026年本屋大賞3位", title: "PRIZE―プライズ―", author: "村山 由佳", comment: "文学賞に執着する作家の狂気と創作の業をスリリングに描き切った話題作。" },
      { rank: 5, tag: "第174回直木賞", title: "カフェーの帰り道", author: "嶋津 輝", comment: "大正から昭和初期の下町を舞台にした、温かく切ない連作短編集。" },
      { rank: 6, tag: "第174回芥川賞", title: "叫び", author: "畠山 丑雄", comment: "現代の閉塞感と人間の内なる声を鋭く切り取った純文学の注目作。" },
      { rank: 7, tag: "医療・感動小説", title: "エピクロスの処方箋", author: "夏川 草介", comment: "『神様のカルテ』著者が贈る医療小説。地域医療の現場で「生きること」の意味を静かに問う。" },
      { rank: 8, tag: "社会派ミステリー", title: "暁星", author: "湊 かなえ", comment: "信仰と家族の愛をテーマに、人間の心の奥底に迫る社会派長編ミステリー。" },
      { rank: 9, tag: "ビジネス書GP大賞", title: "億までの人 億からの人", author: "田中 渓", comment: "読者が選ぶビジネス書グランプリ2026総合グランプリ。資産を築く人の思考と習慣を徹底解剖。" },
      { rank: 10, tag: "話題の新書", title: "考察する若者たち", author: "三宅 香帆", comment: "「考察文化」の流行から、正解と安心を求める現代人の心理を読み解く大ヒット新書。" },
      { rank: 11, tag: "翻訳小説1位", title: "空、はてしない青", author: "メリッサ・ダ・コスタ", comment: "2026年本屋大賞翻訳小説部門1位。余命宣告を受けた青年が旅先で見つけた人生の輝き。" },
      { rank: 12, tag: "群像エンタメ", title: "ブレイクショットの軌跡", author: "逢坂 冬馬", comment: "一つの出来事が連鎖し、人々の運命が交差していく圧巻の群像エンターテインメント。" },
      { rank: 13, tag: "野間文芸賞", title: "世界99", author: "村田 沙耶香", comment: "現代社会の違和感と人間の本質を極限まで突き詰めた衝撃のディストピア長編。" },
      { rank: 14, tag: "心温まる物語", title: "ありか", author: "瀬尾 まいこ", comment: "周囲の人々のさりげない優しさに支えられながら自分の居場所を見つけていく感動作。" },
      { rank: 15, tag: "話題の初小説", title: "青天", author: "若林 正恭", comment: "オードリー若林正恭の初小説。直木賞候補にもなった青春と葛藤の瑞々しい一冊。" },
      { rank: 16, tag: "長編小説", title: "生きとるわ", author: "又吉 直樹", comment: "6年ぶりの長編小説。不器用ながらも懸命に日々を生きる人々の姿をユーモアと哀愁で描く。" },
      { rank: 17, tag: "本格ミステリ大賞", title: "夜と霧の誘拐", author: "笠井 潔", comment: "第26回本格ミステリ大賞受賞。名探偵・矢吹駆が「誘拐」と「殺人」の謎に挑む重厚な推理長編。" },
      { rank: 18, tag: "話題のエッセイ", title: "老後破産の女王", author: "中村 うさぎ", comment: "浪費の女王と呼ばれた著者が、自身の半生と老いのリアルを笑い飛ばす痛快エッセイ。" },
      { rank: 19, tag: "上半期ベストセラー", title: "すごい習慣大百科", author: "堀田 秀吾", comment: "世界中の論文から厳選した112個の科学的習慣をまとめた、2026年上半期ベストセラー。" },
      { rank: 20, tag: "ノンフィクション", title: "僕には鳥の言葉がわかる", author: "鈴木 俊貴", comment: "シジュウカラの言語を解明した動物言語学者の発見と冒険を描く大人気ノンフィクション。" }
    ]
  },

  novel: {
    title: "小説・物語",
    desc: "現代文学・青春・恋愛・ファンタジーなど、物語の宇宙に深く浸れる人気20冊です。",
    books: [
      { rank: 1, tag: "現代文学", title: "イン・ザ・メガチャーチ", author: "朝井 リョウ", comment: "「推し活」やコミュニティへの没入を通じて、現代人が物語を求める心理を描いた2026年本屋大賞受賞作。" },
      { rank: 2, tag: "青春小説", title: "成瀬は天下を取りにいく", author: "宮島 未奈", comment: "滋賀県大津市を舞台に、やりたいことに真っすぐ突き進む主人公・成瀬あかりの痛快青春小説。" },
      { rank: 3, tag: "青春・完結編", title: "成瀬は都を駆け抜ける", author: "宮島 未奈", comment: "成瀬シリーズ完結編。京都を舞台にさらにスケールアップした彼女の活躍に元気をもらえる一冊。" },
      { rank: 4, tag: "人間ドラマ", title: "熟柿", author: "佐藤 正午", comment: "過ちを背負った女性の長い歳月と、静かに訪れる救済を描いた人間ドラマの傑作。" },
      { rank: 5, tag: "医療小説", title: "エピクロスの処方箋", author: "夏川 草介", comment: "患者の人生に寄り添う医師たちの姿を通して、穏やかな幸福とは何かを問いかける感動作。" },
      { rank: 6, tag: "ヒューマン", title: "ありか", author: "瀬尾 まいこ", comment: "人とのつながりの温かさが心に沁みる、読後に大切な人へ感謝を伝えたくなる物語。" },
      { rank: 7, tag: "連作短編", title: "カフェーの帰り道", author: "嶋津 輝", comment: "レトロな喫茶店を舞台に、それぞれの人生を歩む女性たちの機微を描いた直木賞受賞作。" },
      { rank: 8, tag: "翻訳文学", title: "空、はてしない青", author: "メリッサ・ダ・コスタ", comment: "フランスを巡る旅の中で、生きる喜びと愛を取り戻していく感涙の翻訳小説。" },
      { rank: 9, tag: "恋愛小説", title: "汝、星のごとく", author: "凪良 ゆう", comment: "瀬戸内の島で出会った二人の15年間を描く、切なくも美しい恋愛小説の金字塔。" },
      { rank: 10, tag: "スピンオフ短編", title: "星を編む", author: "凪良 ゆう", comment: "『汝、星のごとく』の登場人物たちの知られざる物語を紡いだ、優しさに満ちた連作短編集。" },
      { rank: 11, tag: "芸道・長編", title: "国宝（上・下）", author: "吉田 修一", comment: "歌舞伎の世界に青春のすべてを捧げた男の壮絶な一代記。映画化でも大きな話題を呼んだ名作。" },
      { rank: 12, tag: "世界的ヒット", title: "BUTTER", author: "柚木 麻子", comment: "食と欲望を軸に女性の自立と連帯を描き、世界中で大ヒットを記録した長編小説。" },
      { rank: 13, tag: "群像劇", title: "ブレイクショットの軌跡", author: "逢坂 冬馬", comment: "ビリヤードの球のように連鎖する人々のドラマが圧倒的なカタルシスを生む群像劇。" },
      { rank: 14, tag: "歴史小説", title: "最後の一色", author: "和田 竜", comment: "戦国時代を駆け抜けた武将・一色五郎の苛烈で鮮やかな生き様を描く歴史エンタメ大作。" },
      { rank: 15, tag: "和風ファンタジー", title: "皇后の碧", author: "阿部 智里", comment: "壮大な世界観と緻密な伏線が織りなす、読み応え抜群の和風ファンタジー・ミステリー。" },
      { rank: 16, tag: "エンタメ長編", title: "さよならジャバウォック", author: "伊坂 幸太郎", comment: "軽妙な会話劇と鮮やかな伏線回収が光る、伊坂ワールド全開のエンターテインメント長編。" },
      { rank: 17, tag: "社会派小説", title: "踊りつかれて", author: "塩田 武士", comment: "現代社会の光と影に翻弄される人々のリアルな息遣いを描いた社会派小説。" },
      { rank: 18, tag: "現代文学の定番", title: "コンビニ人間", author: "村田 沙耶香", comment: "「普通」とは何かを軽やかに問いかけ、世界累計300万部を超えた現代日本文学の代表作。" },
      { rank: 19, tag: "大人の恋愛", title: "マチネの終わりに", author: "平野 啓一郎", comment: "天才ギタリストとジャーナリストのすれ違う愛を描いた、大人のための純愛長編。" },
      { rank: 20, tag: "異世界ファンタジー", title: "鹿の王", author: "上橋 菜穂子", comment: "過酷な運命に抗う戦士と医術師の絆を描く、医療×異世界ファンタジーの最高峰。" }
    ]
  },

  script: {
    title: "脚本・シナリオ",
    desc: "話題のドラマ・映画のシナリオブックや、読み物として極上に面白い名作戯曲20冊です。",
    books: [
      { rank: 1, tag: "TVドラマ脚本", title: "silent シナリオブック 完全版", author: "生方 美久", comment: "社会現象を巻き起こした名作ドラマの決定稿シナリオ。ト書きの繊細な心理描写まで味わえる一冊。" },
      { rank: 2, tag: "コメディ脚本", title: "ブラッシュアップライフ シナリオブック", author: "バカリズム", comment: "地元系タイムリープ・ヒューマンコメディの脚本集。リアルで軽妙な会話劇の妙を堪能できる。" },
      { rank: 3, tag: "会話劇の傑作", title: "大豆田とわ子と三人の元夫", author: "坂元 裕二", comment: "名言の宝庫として愛されるロマンティックコメディの脚本集。洒落た会話の応酬が魅力。" },
      { rank: 4, tag: "恋愛映画脚本", title: "花束みたいな恋をした", author: "坂元 裕二", comment: "大ヒット恋愛映画のオリジナルシナリオ。二人の5年間の軌跡と心のすれ違いが鮮やかに蘇る。" },
      { rank: 5, tag: "カンヌ脚本賞", title: "怪物", author: "坂元 裕二", comment: "カンヌ国際映画祭脚本賞受賞作。多角的な視点で真実が浮かび上がる構成の美しさが光る。" },
      { rank: 6, tag: "ヒューマンドラマ", title: "いちばんすきな花 シナリオブック", author: "生方 美久", comment: "4人の男女が紡ぐ「友情」と「居場所」の物語。静かで優しい言葉が心に響く脚本集。" },
      { rank: 7, tag: "法医学ミステリー", title: "アンナチュラル シナリオブック", author: "野木 亜紀子", comment: "法医学ミステリーの傑作ドラマ脚本。1話完結の緻密なプロットと社会派テーマが圧巻。" },
      { rank: 8, tag: "刑事ドラマ脚本", title: "MIU404 シナリオブック", author: "野木 亜紀子", comment: "機動捜査隊のバディが駆け抜けるノンストップエンターテインメントの決定版シナリオ。" },
      { rank: 9, tag: "サスペンス恋愛劇", title: "カルテット", author: "坂元 裕二", comment: "軽井沢で共同生活を送る4人の弦楽奏者の秘密と嘘を描いた、大人のサスペンス×恋愛劇。" },
      { rank: 10, tag: "朝ドラ脚本", title: "虎に翼 シナリオブック", author: "吉田 恵里香", comment: "日本初の女性弁護士をモデルにした朝ドラの脚本集。時代を切り拓く力強いセリフが満載。" },
      { rank: 11, tag: "感動作シナリオ", title: "海のはじまり シナリオブック", author: "生方 美久", comment: "「親子の愛」をテーマに、登場人物それぞれの想いを丁寧にすくい上げた感動作の脚本。" },
      { rank: 12, tag: "連ドラ完全収録", title: "Tシャツが乾くまで シナリオブック完全版", author: "（ドラマ脚本）", comment: "話題の金曜ドラマを完全収録。映像とはまた違う文字ならではの余韻を楽しめる一冊。" },
      { rank: 13, tag: "注目戯曲", title: "UFO山", author: "（戯曲・シナリオ）", comment: "独特の空気感と不思議な設定で注目を集める最新戯曲。演劇ファン必読の注目作。" },
      { rank: 14, tag: "日本近代戯曲", title: "組曲虐殺", author: "井上 ひさし", comment: "作家・小林多喜二の生涯を音楽劇として描いた、日本の近代戯曲を代表する不朽の名作。" },
      { rank: 15, tag: "二人芝居の金字塔", title: "笑の大学", author: "三谷 幸喜", comment: "戦時下の検閲官と劇作家の二人芝居。笑いとは何かを問う、三谷喜劇の最高傑作。" },
      { rank: 16, tag: "サスペンス喜劇", title: "東京サンシャインボーイズの「罠」", author: "三谷 幸喜", comment: "緻密な伏線とテンポの良い会話で観客を魅了する、伝説的劇団の傑作サスペンス喜劇。" },
      { rank: 17, tag: "不条理演劇", title: "ゴドーを待ちながら", author: "サミュエル・ベケット", comment: "不条理演劇の金字塔。何気ない会話の中に人間の存在意義が浮かび上がる世界文学の名戯曲。" },
      { rank: 18, tag: "古典戯曲", title: "ハムレット", author: "ウィリアム・シェイクスピア", comment: "「生きるべきか、死ぬべきか」の名ゼリフで知られる、演劇史上最も愛される悲劇。" },
      { rank: 19, tag: "密室議論劇", title: "十二人の怒れる男", author: "レジナルド・ローズ", comment: "密室の陪審員室で繰り広げられる白熱の議論劇。脚本術のお手本としても名高い名作。" },
      { rank: 20, tag: "創作論・エッセイ", title: "神童ばかりのクリエイティブの世界で、私が考えたこと", author: "（クリエイティブ論）", comment: "創作の現場で悩みながらも表現を続けるクリエイターのリアルな思考を綴った話題書。" }
    ]
  },

  essay: {
    title: "詩・エッセイ",
    desc: "心が軽くなる人気エッセイから、静かな夜に味わいたい現代詩集・随筆まで20冊を厳選しました。",
    books: [
      { rank: 1, tag: "2026年話題作", title: "老後破産の女王", author: "中村 うさぎ", comment: "波乱万丈な半生と老いの現実をユーモアたっぷりに笑い飛ばす痛快エッセイ。" },
      { rank: 2, tag: "心に寄り添う言葉", title: "それでも光に手を伸ばす", author: "Payao", comment: "SNSで大きな共感を呼んだ人気エッセイ。眠れない夜にそっと心に寄り添う優しい言葉たち。" },
      { rank: 3, tag: "芸人エッセイ", title: "饅頭以外ぜんぶこわい", author: "真空ジェシカ・ガク", comment: "人気お笑い芸人による初エッセイ。不器用すぎる日常のエピソードにくすっと笑える一冊。" },
      { rank: 4, tag: "共感ベストセラー", title: "虚弱に生きる", author: "絶対に終電を逃さない女", comment: "体力がない中でどう生き抜くか？虚弱体質のリアルと生存戦略を綴った共感必至のエッセイ。" },
      { rank: 5, tag: "爆笑シリーズ", title: "そして誰もゆとらなくなった", author: "朝井 リョウ", comment: "大人気『ゆとり』エッセイシリーズ。日常の些細な出来事を壮大な笑いに変える抱腹絶倒の随筆。" },
      { rank: 6, tag: "伝説の随筆", title: "風と共にゆとりぬ", author: "朝井 リョウ", comment: "電車の中で読むのは危険な爆笑エピソードが満載のベストセラーエッセイ集。" },
      { rank: 7, tag: "ロングセラー続編", title: "いのちの車窓から 2", author: "星野 源", comment: "日々の風景や出会った人々の記憶を誠実な言葉で綴った、人気エッセイの第2弾。" },
      { rank: 8, tag: "俳優エッセイ", title: "そもそも", author: "上白石 萌音", comment: "日常の小さな気づきや好きなものへの愛を瑞々しい感性で綴った、温かいエッセイ集。" },
      { rank: 9, tag: "ひとり時間の本", title: "すこやかなひとりぼっちの守り方", author: "うすい はるか", comment: "一人の時間を心地よく大切に過ごすためのヒントが詰まった、静かで優しいエッセイ。" },
      { rank: 10, tag: "歌人の言葉論", title: "生きる言葉", author: "俵 万智", comment: "歌人・俵万智がSNS時代の言葉のあり方や、心を動かす表現の魅力を紐解く新書エッセイ。" },
      { rank: 11, tag: "現代短歌の金字塔", title: "サラダ記念日", author: "俵 万智", comment: "日常の何気ない瞬間を鮮やかな三十一文字に切り取った、現代短歌ブームの原点となる名歌集。" },
      { rank: 12, tag: "国民的エッセイ", title: "もものかんづめ", author: "さくら ももこ", comment: "世代を超えて愛され続ける国民的エッセイ。日常のユーモアが詰まった永遠のベストセラー。" },
      { rank: 13, tag: "詩的な物語", title: "すべて真夜中の恋人たち", author: "川上 未映子", comment: "詩的な文体で孤独と光の美しさを描いた、静かな夜の読書にぴったりの一冊。" },
      { rank: 14, tag: "現代詩の原点", title: "二十億光年の孤独", author: "谷川 俊太郎", comment: "宇宙と人間のつながりを瑞々しい言葉で歌い上げた、日本現代詩を代表する記念碑的詩集。" },
      { rank: 15, tag: "名詩集", title: "茨木のり子詩集", author: "茨木 のり子", comment: "「自分の感受性くらい」など、凛とした強さと優しさで背中を押してくれる名詩集。" },
      { rank: 16, tag: "コミックエッセイ", title: "天国での暮らしはどうですか", author: "中山 有香里", comment: "看護師としての経験をもとに、命と別れ、残された人々の想いを描く涙のコミックエッセイ。" },
      { rank: 17, tag: "本好き必読", title: "本なら売るほど", author: "児島 青", comment: "古本屋を舞台に、本をめぐる人々の温かなドラマを描いた本好きのための名作コミック。" },
      { rank: 18, tag: "季節を味わう随筆", title: "日日是好日", author: "森下 典子", comment: "お茶のお稽古を通して季節の移ろいと「今を味わうこと」の大切さに気づく名エッセイ。" },
      { rank: 19, tag: "暮らしの知恵", title: "初老の作法 老いるを楽しむ50のアイデア", author: "（生活エッセイ）", comment: "年齢を重ねることを前向きに楽しむための小さな工夫と心の持ち方を提案する一冊。" },
      { rank: 20, tag: "不朽の随想集", title: "道をひらく", author: "松下 幸之助", comment: "50年以上読み継がれる不朽の随想集。迷ったときに静かに心を整えてくれる短い言葉の宝庫。" }
    ]
  },

  life: {
    title: "暮らし・趣味",
    desc: "インテリア・セルフケア・片付け・料理・旅など、毎日の生活を心地よく整える20冊です。",
    books: [
      { rank: 1, tag: "セルフケア", title: "hibi hibi 12ヵ月のセルフケアブック", author: "asako", comment: "季節ごとの家仕事や晩酌など、自分をいたわり丁寧な暮らしを楽しむための12ヶ月の記録。" },
      { rank: 2, tag: "インテリア", title: "海外みたいにセンスのある部屋のつくり方", author: "早［SAKI］", comment: "カラフル＆モダンポップなインテリア実例が満載。自分の部屋をもっと好きになる一冊。" },
      { rank: 3, tag: "余白の習慣", title: "なんにもしない。「余白」という最高の習慣", author: "檸檬", comment: "時間・心・環境の3つの余白をつくることで、忙しさに追われず心地よく生きる方法を提案。" },
      { rank: 4, tag: "メンタルケア", title: "いつも機嫌よくいられる本", author: "有川 真由美", comment: "日々の気分の波を穏やかに整え、毎日を機嫌よく過ごすための29の小さな習慣を解説。" },
      { rank: 5, tag: "片付けのバイブル", title: "人生がときめく片づけの魔法", author: "近藤 麻理恵", comment: "「ときめくか」を基準にモノと向き合い、理想の暮らしを手に入れる世界的大ベストセラー。" },
      { rank: 6, tag: "開運・ライフ", title: "ゲッターズ飯田の五星三心占い 2027", author: "ゲッターズ 飯田", comment: "毎年大人気の開運ガイド。新しい1年の運気の流れと日々の過ごし方のヒントが満載。" },
      { rank: 7, tag: "家事の裏ワザ", title: "NHK 明日から使える 百\"家事\"典", author: "NHK出版", comment: "掃除・洗濯・料理のちょっとしたコツが満載。毎日の家事がグッと楽になる実用百科。" },
      { rank: 8, tag: "休日の過ごし方", title: "世界の一流は「休日」に何をしているのか", author: "越川 慎司", comment: "休日の過ごし方を変えることで心身をリフレッシュし、平日のパフォーマンスを高める技術。" },
      { rank: 9, tag: "健康・コンディション", title: "新版 最高の体調", author: "鈴木 祐", comment: "進化医学のアプローチから、現代人の不調やストレスを根本から整える科学的セルフケア本。" },
      { rank: 10, tag: "幸福論・脳科学", title: "精神科医が見つけた 3つの幸福", author: "樺沢 紫苑", comment: "脳内物質の働きから「健康・つながり・成功」の優先順位を解き明かす幸福の教科書。" },
      { rank: 11, tag: "基本の料理", title: "有元葉子の「これだけでいい」基本の料理", author: "有元 葉子", comment: "素材の美味しさを引き出すシンプルな調理法と、台所仕事が楽しくなる知恵が詰まった名著。" },
      { rank: 12, tag: "おうち中華", title: "あたらしい家中華", author: "酒徒", comment: "自宅のキッチンで驚くほど美味しく作れる本格中華レシピ。料理好きから絶大な支持を集める一冊。" },
      { rank: 13, tag: "ひとり旅小説", title: "ひとり旅日和", author: "秋川 滝美", comment: "自分のペースで気ままに旅を楽しむ主人公の姿に、今すぐどこかへ出かけたくなる物語。" },
      { rank: 14, tag: "睡眠改善", title: "眠れなくなるほど面白い 図解 睡眠の話", author: "西野 精治", comment: "質の高い睡眠をとるための科学的メカニズムと実践法をイラスト付きで分かりやすく解説。" },
      { rank: 15, tag: "絶景写真集", title: "死ぬまでに行きたい！世界の絶景", author: "詩歩", comment: "ページをめくるだけで旅気分を味わえる、美しい写真と旅の豆知識が詰まったビジュアルブック。" },
      { rank: 16, tag: "北欧スタイル", title: "北欧、暮らしの道具店 心地いいわが家のつくり方", author: "クラシコム", comment: "無理なく続けられる収納やインテリアの工夫など、等身大の暮らしのアイデア集。" },
      { rank: 17, tag: "コーヒーの教養", title: "珈琲の世界史", author: "旦部 幸博", comment: "いつものコーヒーがもっと美味しくなる！一杯のカップに秘められた歴史と文化の物語。" },
      { rank: 18, tag: "ストレッチ実用", title: "すごいストレッチ", author: "崎田 ミナ", comment: "デスクワークの疲れや体のコリを無理なくほぐす、イラストで分かりやすいセルフケア本。" },
      { rank: 19, tag: "読書と暮らし", title: "なぜ働いていると本が読めなくなるのか", author: "三宅 香帆", comment: "情報過多の現代で、読書や趣味の時間を取り戻すためのヒントを歴史から紐解くベストセラー。" },
      { rank: 20, tag: "インプット術", title: "「話が面白い人」は何をどう読んでいるのか", author: "三宅 香帆", comment: "日常のインプットを楽しく自分の言葉に変える、読書と鑑賞のコツを伝授する一冊。" }
    ]
  },

  mystery: {
    title: "ミステリー",
    desc: "2026年の本格ミステリ大賞受賞作から、一気読み必至の謎解き・ホラーミステリーまで20冊を厳選しました。",
    books: [
      { rank: 1, tag: "第26回本格ミステリ大賞", title: "夜と霧の誘拐", author: "笠井 潔", comment: "「誘拐」と「殺人」の二つの事件を名探偵・矢吹駆が解き明かす、重厚な本格推理長編。" },
      { rank: 2, tag: "このミス2026 1位", title: "失われた貌", author: "櫻田 智也", comment: "2026年本屋大賞ノミネート作。地味で丁寧な捜査の積み重ねと深い人間ドラマで魅せる警察小説。" },
      { rank: 3, tag: "クライム推理", title: "殺し屋の営業術", author: "野宮 有", comment: "2026年本屋大賞6位。殺し屋を相手に命懸けのプレゼンを仕掛ける新感覚エンターテインメント。" },
      { rank: 4, tag: "日常×本格謎解き", title: "探偵小石は恋しない", author: "森 バジル", comment: "軽快なラブコメ調から一転、鮮やかな仕掛けに驚かされる話題のミステリー。" },
      { rank: 5, tag: "社会派イヤミス", title: "暁星", author: "湊 かなえ", comment: "信仰と家族の闇に迫る、湊かなえならではの心理描写と衝撃の展開が待つ長編。" },
      { rank: 6, tag: "王道・館ミステリ", title: "処刑館殺人事件", author: "西式 豊", comment: "クローズドサークル×館もの。緻密なトリックと謎解きの醍醐味を味わえる本格推理。" },
      { rank: 7, tag: "心理サスペンス", title: "ファイア・ドーム", author: "辻村 深月", comment: "人間の心の揺れと巧妙なミステリー要素が融合した、一気読み必至の最新長編。" },
      { rank: 8, tag: "グルメ×日常の謎", title: "謎の香りはパン屋から", author: "土屋 うさぎ", comment: "焼きたてのパンの香りとともに日常の小さな謎が解き明かされる、心温まるミステリー。" },
      { rank: 9, tag: "上半期文庫1位", title: "一次元の挿し木", author: "松下 龍之介", comment: "『このミステリーがすごい！』大賞受賞作。実在する湖と驚きの告知から始まる壮大な謎解き。" },
      { rank: 10, tag: "翻訳心理スリラー", title: "ハウスメイド", author: "フリーダ・マクファデン", comment: "2026年本屋大賞翻訳小説部門2位。豪邸に住み込みで働く女性の恐怖と秘密を描くスリラー。" },
      { rank: 11, tag: "海外YAミステリー", title: "夜明けまでに誰かが", author: "ホリー・ジャクソン", comment: "一晩の出来事をリアルタイムで追う緊迫の展開。結末の衝撃に息を呑む推理小説。" },
      { rank: 12, tag: "不動産ミステリー", title: "変な家", author: "雨穴", comment: "一枚の間取り図に隠された恐ろしい違和感とは？累計数百万部を突破した大ヒット作。" },
      { rank: 13, tag: "地図ミステリー", title: "変な地図", author: "雨穴", comment: "2026年上半期フィクション1位。奇妙な地図から真実を辿る体験型モキュメンタリー。" },
      { rank: 14, tag: "新本格の金字塔", title: "十角館の殺人", author: "綾辻 行人", comment: "孤島の館で起こる連続殺人と、たった一行の衝撃はミステリー史に残る必見の名作。" },
      { rank: 15, tag: "極限クローズド", title: "方舟", author: "夕木 春央", comment: "地下建築に閉じ込められた9人。「誰か1人が犠牲になれば脱出できる」極限の選択を描く傑作。" },
      { rank: 16, tag: "特殊設定推理", title: "屍人荘の殺人", author: "今村 昌弘", comment: "前代未聞の特殊設定の中で繰り広げられる本格推理。ミステリー賞を総なめにした話題作。" },
      { rank: 17, tag: "ガリレオシリーズ", title: "容疑者Xの献身", author: "東野 圭吾", comment: "天才数学者が仕掛けた完全犯罪と、湯川学の対決を描く切なくも完璧な推理小説。" },
      { rank: 18, tag: "世界最高峰の古典", title: "そして誰もいなくなった", author: "アガサ・クリスティ", comment: "孤島に招かれた10人が童謡の歌詞通りに消えていく、クローズドサークルの原点。" },
      { rank: 19, tag: "ユーモア本格", title: "殺人事件に巻き込まれて走っている場合ではないメロス", author: "五条 紀夫", comment: "名作『走れメロス』の世界で殺人事件が発生！？笑いと本格推理が融合した話題作。" },
      { rank: 20, tag: "長編サスペンス", title: "白夜行", author: "東野 圭吾", comment: "一つの事件を巡る少年と少女の19年間を圧倒的スケールで描いた現代ミステリーの金字塔。" }
    ]
  },

  business: {
    title: "ビジネス",
    desc: "ビジネス書グランプリ2026受賞作やベストセラーから、思考・習慣・お金・AI時代を生き抜く20冊を厳選しました。",
    books: [
      { rank: 1, tag: "ビジネス書GP2026 大賞", title: "億までの人 億からの人", author: "田中 渓", comment: "読者が選ぶビジネス書グランプリ2026総合グランプリ。富裕層の思考法と資産形成のリアルを解明。" },
      { rank: 2, tag: "2026年上半期 総合1位", title: "すごい習慣大百科", author: "堀田 秀吾", comment: "世界中の科学論文から導き出した112個の「続く習慣」を網羅した大ヒット実用書。" },
      { rank: 3, tag: "マネジメント部門賞", title: "冒険する組織のつくりかた", author: "安斎 勇樹", comment: "ビジネス書グランプリ2026受賞。指示待ち組織から抜け出す5つの思考法を解説。" },
      { rank: 4, tag: "話し方ベストセラー", title: "人は話し方が9割 2", author: "永松 茂久", comment: "令和最大のベストセラー待望の続編。人間関係がもっと楽になる会話の極意をわかりやすく解説。" },
      { rank: 5, tag: "リベラルアーツ部門賞", title: "お金の不安という幻想", author: "田内 学", comment: "ビジネス書グランプリ2026受賞。お金の本質と社会とのつながりを問い直す一冊。" },
      { rank: 6, tag: "マネー本の決定版", title: "改訂版 本当の自由を手に入れるお金の大学", author: "両＠リベ大学長", comment: "貯める・稼ぐ・増やす・守る・使うの5つの力を体系化。新NISA時代にも対応した定番書。" },
      { rank: 7, tag: "イノベーション部門賞", title: "AIのド素人ですが、10年後も仕事とお金に困らない方法を教えて下さい！", author: "木内 翔大", comment: "ビジネス書グランプリ2026受賞。AI時代を生き抜くための実践的ロードマップ。" },
      { rank: 8, tag: "AI・テクノロジー論", title: "アフターAI", author: "シバタ ナオキ", comment: "生成AIが当たり前になった世界で、企業と個人のビジネスモデルがどう変わるかを鋭く予測。" },
      { rank: 9, tag: "物語で学ぶ自己啓発", title: "世界の果てのカフェ", author: "ジョン・ストレルキー", comment: "全世界500万部突破の物語形式ベストセラー。カフェで渡された「3つの質問」が人生を変える。" },
      { rank: 10, tag: "人生とお金の哲学", title: "DIE WITH ZERO", author: "ビル・パーキンス", comment: "お金を貯め込むのではなく、今しかできない「経験」に投資して人生の幸福度を最大化する名著。" },
      { rank: 11, tag: "思考整理・会話術", title: "頭のいい人が話す前に考えていること", author: "安達 裕哉", comment: "「知性」と「信頼」を同時に手に入れるための思考の整理法とコミュニケーション術。" },
      { rank: 12, tag: "問題解決フレーム", title: "本質をつかむ", author: "羽田 康祐", comment: "複雑な問題から本当に重要なポイントを見抜き、的確な打ち手を導き出す思考の技術。" },
      { rank: 13, tag: "メンタル・集中力", title: "考えてはいけないことリスト", author: "（思考整理・心理学）", comment: "他人の評価や過去の後悔など、脳のリソースを奪う「無意味な思考」を手放す科学的メソッド。" },
            { rank: 14, tag: "個人発信・副業", title: "発信をお金にかえる勇気", author: "末吉 宏臣", comment: "自分の好きなことや経験を価値に変え、ファンとつながりながら収益化する個人発信の教科書。" },
      { rank: 15, tag: "時間術の定番", title: "エッセンシャル思考", author: "グレッグ・マキューン", comment: "「より少なく、しかしより良く」。本当に重要なことだけに集中するための時間と選択の技術。" },
      { rank: 16, tag: "知的生産バイブル", title: "イシューからはじめよ", author: "安宅 和人", comment: "「解くべき問題」を見極めることで、圧倒的な生産性と成果を生み出す知的生産のバイブル。" },
      { rank: 17, tag: "心理学ベストセラー", title: "嫌われる勇気", author: "岸見 一郎 / 古賀 史健", comment: "アドラー心理学を対話形式でわかりやすく解説。職場の人間関係や他人の目から自由になる一冊。" },
      { rank: 18, tag: "不朽の自己啓発", title: "7つの習慣", author: "スティーブン・R・コヴィー", comment: "時代や職種を超えて読み継がれる自己啓発の金字塔。人格とリーダーシップの土台をつくる名著。" },
      { rank: 19, tag: "言語化スキル", title: "言語化するための小説思考", author: "小川 哲", comment: "直木賞作家が明かす「考えを言葉にする技術」。企画書やプレゼンにも応用できる表現論。" },
      { rank: 20, tag: "マーケティング心理", title: "読まない人に、本を売れ。", author: "永松 茂久", comment: "「どうすれば相手の心が動くのか？」マーケティングと人の心理の本質を突く実践的ビジネス書。" }
    ]
  }
};
let activeCat = "new";
const grid = document.getElementById("bookGrid");
const currentTitle = document.getElementById("currentTitle");
const currentDesc = document.getElementById("currentDesc");
const searchInput = document.getElementById("searchInput");
const pillButtons = document.querySelectorAll(".pill-btn");

function renderBooks() {
  const data = categoryData[activeCat];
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

function switchCategory(catKey) {
  if (!categoryData[catKey]) return;
  activeCat = catKey;
  pillButtons.forEach(btn => {
    btn.classList.toggle("active", btn.dataset.cat === catKey);
  });
  renderBooks();
}

pillButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    searchInput.value = "";
    switchCategory(btn.dataset.cat);
  });
});

searchInput.addEventListener("input", renderBooks);

const params = new URLSearchParams(window.location.search);
const initialCat = params.get("cat");
switchCategory(initialCat || "new");
