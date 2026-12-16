document.addEventListener("DOMContentLoaded", () => {
  const header = document.querySelector("header");
  if (!header) return;

  const logo = header.querySelector(".site-logo");
  const rightWrap = document.createElement("div");
  rightWrap.className = "header-right";

  if (logo) {
    rightWrap.appendChild(logo);
  }

  // ハンバーガーボタン生成
  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = "hamburger-btn";
  btn.setAttribute("aria-label", "メニューを開く");
  btn.setAttribute("aria-expanded", "false");
  btn.innerHTML = "<span></span><span></span><span></span>";
  rightWrap.appendChild(btn);
  header.appendChild(rightWrap);

  // オーバーレイとドロワーメニュー生成
  const overlay = document.createElement("div");
  overlay.className = "nav-overlay";

  const nav = document.createElement("nav");
  nav.className = "drawer-nav";
  nav.setAttribute("aria-label", "サイト内ナビゲーション");
  nav.innerHTML = `
    <ul class="drawer-list">
      <li><a href="./sousaku.html"><span>✦ トップページへ戻る</span><span>→</span></a></li>
      <li><a href="./bookworm.html"><span>✦ 本の虫「ルミ」に聞く</span><span>→</span></a></li>
    </ul>

    <div class="drawer-section-title">切り口から探す（80選）</div>
    <ul class="drawer-list">
      <li><a href="./search.html?tab=genre"><span>ジャンル・カテゴリー</span><span>→</span></a></li>
      <li><a href="./search.html?tab=mood"><span>テーマ・気分で選ぶ</span><span>→</span></a></li>
      <li><a href="./search.html?tab=time"><span>読了時間・ボリューム別</span><span>→</span></a></li>
      <li><a href="./search.html?tab=ranking"><span>ランキング / 殿堂入り</span><span>→</span></a></li>
    </ul>

    <div class="drawer-section-title">カテゴリー別（各20選）</div>
    <ul class="drawer-list">
      <li><a href="./category.html?cat=new"><span>新着・注目の本</span><span>→</span></a></li>
      <li><a href="./category.html?cat=novel"><span>小説・物語</span><span>→</span></a></li>
      <li><a href="./category.html?cat=script"><span>脚本・シナリオ</span><span>→</span></a></li>
      <li><a href="./category.html?cat=essay"><span>詩・エッセイ</span><span>→</span></a></li>
      <li><a href="./category.html?cat=life"><span>暮らし・趣味</span><span>→</span></a></li>
      <li><a href="./category.html?cat=mystery"><span>ミステリー</span><span>→</span></a></li>
      <li><a href="./category.html?cat=business"><span>ビジネス</span><span>→</span></a></li>
    </ul>
  `;

  document.body.append(overlay, nav);

  function toggleMenu(forceClose = false) {
    const isOpen = forceClose ? false : !nav.classList.contains("open");
    nav.classList.toggle("open", isOpen);
    overlay.classList.toggle("open", isOpen);
    btn.classList.toggle("open", isOpen);
    btn.setAttribute("aria-expanded", String(isOpen));
  }

  btn.addEventListener("click", () => toggleMenu());
  overlay.addEventListener("click", () => toggleMenu(true));
});
