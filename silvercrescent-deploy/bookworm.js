const questions = [
  {
    step: "STEP 1 / 3",
    lumi: "こんにちは！今日はどんな物語の星へ旅に出かけたいですか？今の気分に一番近いものを選んでみてね。",
    question: "Q1. 今の気分に近いのはどれですか？",
    options: [
      { label: "元気がほしい・前向きになりたい", type: "energy" },
      { label: "心を揺さぶられたい・泣きたい", type: "emotion" },
      { label: "ドキドキしたい・謎を解きたい", type: "thrill" },
      { label: "知識を深めたい・暮らしを整えたい", type: "growth" }
    ]
  },
  {
    step: "STEP 2 / 3",
    lumi: "なるほど、素敵な気分だね！次は、どのくらいの時間を使って本の世界を楽しみたいか教えてくれる？",
    question: "Q2. どのくらいのボリュームで読みたいですか？",
    options: [
      { label: "スキマ時間でサクッと（短編・エッセイ）", time: "short" },
      { label: "週末にじっくり没頭（長編・本格派）", time: "long" }
    ]
  },
  {
    step: "STEP 3 / 3",
    lumi: "いよいよ最後の質問だよ！どんな雰囲気の世界観に惹かれるかな？",
    question: "Q3. どんな雰囲気の作品に惹かれますか？",
    options: [
      { label: "温かく優しい・日常の輝き", mood: "warm" },
      { label: "スリリング・知的で刺激的", mood: "sharp" }
    ]
  }
];

// 回答（Q1のtype）ごとのルミのメッセージとおすすめ3冊
const recommendations = {
  energy: {
    message: "前向きなエネルギーをチャージしたいあなたへ！読後に思わず笑顔になって、明日が少し楽しみになる3冊を選んだよ。",
    books: [
      { tag: "痛快青春小説", title: "成瀬は天下を取りにいく", author: "宮島 未奈", comment: "やりたいことに真っすぐ突き進む主人公の姿に、元気と勇気をもらえる国民的ベストセラー。" },
      { tag: "会話劇の傑作", title: "大豆田とわ子と三人の元夫", author: "坂元 裕二", comment: "洒落たセリフと温かな人間関係に、くすっと笑って心が軽くなる名作シナリオ。" },
      { tag: "元気が出る随筆", title: "そして誰もゆとらなくなった", author: "朝井 リョウ", comment: "日常の些細な出来事を壮大な笑いに変える、気分転換にぴったりの抱腹絶倒エッセイ。" }
    ]
  },
  emotion: {
    message: "心の奥までじっくり味わいたい夜だね。静かな感動と美しい余韻に包まれる、とっておきの3冊を用意したよ。",
    books: [
      { tag: "心に沁みる連作集", title: "星を編む", author: "凪良 ゆう", comment: "愛と再生を描く『汝、星のごとく』のその後を紡いだ、優しさと涙あふれる物語。" },
      { tag: "心温まる物語", title: "ありか", author: "瀬尾 まいこ", comment: "周囲の人のさりげない優しさに支えられながら自分の居場所を見つける感動作。" },
      { tag: "海外翻訳小説1位", title: "空、はてしない青", author: "メリッサ・ダ・コスタ", comment: "フランスを巡る旅の中で、生きる喜びと愛を取り戻していく感涙の長編小説。" }
    ]
  },
  thrill: {
    message: "ページをめくる手が止まらない体験を求めているね！伏線と謎解きに夢中になれる刺激的な3冊はこちら！",
    books: [
      { tag: "このミス2026 1位", title: "失われた貌", author: "櫻田 智也", comment: "緻密な捜査の積み重ねと深い人間ドラマが交差する、一気読み必至の本格警察小説。" },
      { tag: "体験型ミステリー", title: "変な家", author: "雨穴", comment: "一枚の間取り図に隠された恐ろしい違和感から始まる、夜更かし必至の大ヒット作。" },
      { tag: "クライム推理", title: "殺し屋の営業術", author: "野宮 有", comment: "トップ営業マンの交渉術が裏社会で炸裂する、スピード感抜群のエンターテインメント。" }
    ]
  },
  growth: {
    message: "新しい視点や心地よい習慣を取り入れたいあなたへ！毎日の暮らしと仕事がちょっと豊かになる3冊を選んだよ。",
    books: [
      { tag: "2026年上半期1位", title: "すごい習慣大百科", author: "堀田 秀吾", comment: "世界中の研究論文から厳選した112個の科学的習慣をまとめた、実践しやすい決定版。" },
      { tag: "話題の教養新書", title: "なぜ働いていると本が読めなくなるのか", author: "三宅 香帆", comment: "情報過多の現代で、読書や自分の時間を取り戻すヒントを歴史から紐解くベストセラー。" },
      { tag: "ビジネス書GP大賞", title: "億までの人 億からの人", author: "田中 渓", comment: "資産を築く人の思考と行動の法則を解き明かし、視座を広げてくれる話題書。" }
    ]
  }
};

let currentStep = 0;
let selectedType = "energy";

const stepInfo = document.getElementById("stepInfo");
const questionText = document.getElementById("questionText");
const optionsContainer = document.getElementById("optionsContainer");
const lumiMessage = document.getElementById("lumiMessage");
const quizBox = document.getElementById("quizBox");
const resultArea = document.getElementById("resultArea");
const resultGrid = document.getElementById("resultGrid");
const retryBtn = document.getElementById("retryBtn");

function renderQuestion() {
  const q = questions[currentStep];
  stepInfo.textContent = q.step;
  lumiMessage.textContent = q.lumi;
  questionText.textContent = q.question;
  optionsContainer.innerHTML = "";

  q.options.forEach(opt => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "option-btn";
    btn.textContent = opt.label;
    btn.addEventListener("click", () => {
      if (opt.type) selectedType = opt.type;
      currentStep++;
      if (currentStep < questions.length) {
        renderQuestion();
      } else {
        showResult();
      }
    });
    optionsContainer.appendChild(btn);
  });
}

function showResult() {
  const rec = recommendations[selectedType] || recommendations.energy;
  quizBox.hidden = true;
  resultArea.hidden = false;
  lumiMessage.textContent = rec.message;
  resultGrid.innerHTML = "";

  rec.books.forEach((book, idx) => {
    const query = encodeURIComponent(book.title + " " + book.author + " 本");
    const searchUrl = "https://google.com" + query;

    const card = document.createElement("article");
    card.className = "book-card";

    const badge = document.createElement("span");
    badge.className = "rank-badge";
    badge.textContent = "おすすめ #" + (idx + 1);

    const tag = document.createElement("span");
    tag.className = "book-tag";
    tag.textContent = book.tag;

    const title = document.createElement("h3");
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
    resultGrid.appendChild(card);
  });
}

retryBtn.addEventListener("click", () => {
  currentStep = 0;
  quizBox.hidden = false;
  resultArea.hidden = true;
  renderQuestion();
});

renderQuestion();
