document.addEventListener("DOMContentLoaded", () => {
  // 1. ハンバーガーメニュー専用のCSSを自動注入（既存レイアウトに干渉しない）
  const style = document.createElement("style");
  style.textContent = `
    .bu-hamburger-btn {
      position: fixed;
      top: 18px;
      right: 18px;
      width: 46px;
      height: 46px;
      border-radius: 50%;
      background: rgba(42, 34, 74, 0.78);
      border: 1.5px solid rgba(255, 255, 255, 0.4);
      backdrop-filter: blur(10px);
      -webkit-backdrop-filter: blur(10px);
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      gap: 5px;
      cursor: pointer;
      z-index: 9999;
      box-shadow: 0 4px 16px rgba(0, 0, 0, 0.25);
      transition: all 0.25s ease;
    }
    .bu-hamburger-btn:hover {
      border-color: #ffd479;
      transform: scale(1.05);
    }
    .bu-hamburger-btn span {
      display: block;
      width: 20px;
      height: 2px;
      background: #ffffff;
      border-radius: 2px;
      transition: transform 0.3s ease, opacity 0.3s ease, background 0.3s ease;
    }
    .bu-hamburger-btn.open span { background: #ffd479; }
    .bu-hamburger-btn.open span:nth-child(1) { transform: translateY(7px) rotate(45deg); }
    .bu-hamburger-btn.open span:nth-child(2) { opacity: 0; }
    .bu-hamburger-btn.open span:nth-child(3) { transform: translateY(-7px) rotate(-45deg); }

    .bu-nav-overlay {
      position: fixed;
      inset: 0;
      background: rgba(15, 10, 32, 0.65);
      backdrop-filter: blur(4px);
      opacity: 0;
      visibility: hidden;
      transition: all 0.3s ease;
      z-index: 9997;
    }
    .bu-nav-overlay.open { opacity: 1; visibility: visible; }

    .bu-drawer-nav {
      position: fixed;
      top: 0;
      right: 0;
      width: min(320px, 85vw);
      height: 100dvh;
      background: linear-gradient(160deg, rgba(48, 38, 86, 0.96) 0%, rgba(28, 22, 54, 0.98) 100%);
      border-left: 1px solid rgba(255, 212, 121, 0.35);
      backdrop-filter: blur(16px);
      -webkit-backdrop-filter: blur(16px);
      padding: 78px 22px 40px;
      overflow-y: auto;
      transform: translateX(100%);
      transition: transform 0.32s cubic-bezier(0.22, 1, 0.36, 1);
      z-index: 9998;
      font-family: "Noto Sans JP", sans-serif;
    }
    .bu-drawer-nav.open { transform: translateX(0); }

    .bu-drawer-title {
      font-size: 0.75rem;
      font-weight: bold;
      letter-spacing: 0.08em;
      color: #ffd479;
      margin: 18px 0 8px;
      padding-bottom: 4px;
      border-bottom: 1px solid rgba(255, 212, 121, 0.25);
    }
    .bu-drawer-list {
      list-style: none;
      padding: 0;
      margin: 0;
      display: flex;
      flex-direction: column;
      gap: 6px;
    }
    .bu-drawer-list a {
      display: flex;
      justify-content: space-between;
      align-items: center;
      color: #ffffff;
      text-decoration: none;
      font-size: 0.92rem;
      padding: 10px 14px;
      border-radius: 12px;
      background: rgba(255, 255, 255, 0.06);
      transition: background 0.2s, color 0.2s;
    }
    .bu-drawer-list a:hover {
      background: rgba(255, 255, 255, 0.16);
      color: #ffd479;
    }
  `;
  document.head.appendChild(style);

  // 2. ボタン・オーバーレイ・ドロワー本体を生成
  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = "bu-hamburger-btn";
  btn.setAttribute("aria-label", "メニューを開く");
  btn.setAttribute("aria-expanded", "false");
  btn.innerHTML = "<span></span><span></span><span></span>";

  const overlay = document.createElement("div");
  overlay.className = "bu-nav-overlay";

  const nav = document.createElement("nav");
  nav.className = "bu-drawer-nav";
  nav.setAttribute("aria-label", "サイト内ナビゲーション");
  nav.innerHTML = `
    <ul class="bu-drawer-list">
      <li><a href="./sousaku.html"><span>✦ トップページ</span><span>→</span></a></li>
      <li><a href="./bookworm.html"><span>✦ 「ぺいじ」に聞く</span><span>→</span></a></li>
    </ul>

    <div class="bu-drawer-title">探す（80選）</div>
    <ul class="bu-drawer-list">
      <li><a href="./search.html?tab=genre"><span>ジャンル・カテゴリー</span><span>→</span></a></li>
      <li><a href="./search.html?tab=mood"><span>テーマ・気分で選ぶ</span><span>→</span></a></li>
      <li><a href="./search.html?tab=time"><span>読了時間・ボリューム別</span><span>→</span></a></li>
      <li><a href="./search.html?tab=ranking"><span>ランキング / 殿堂入り</span><span>→</span></a></li>
    </ul>

    <div class="bu-drawer-title">カテゴリー別（各20選）</div>
    <ul class="bu-drawer-list">
      <li><a href="./category.html?cat=new"><span>新着・注目の本</span><span>→</span></a></li>
      <li><a href="./category.html?cat=novel"><span>小説・物語</span><span>→</span></a></li>
      <li><a href="./category.html?cat=script"><span>脚本・シナリオ</span><span>→</span></a></li>
      <li><a href="./category.html?cat=essay"><span>詩・エッセイ</span><span>→</span></a></li>
      <li><a href="./category.html?cat=life"><span>暮らし・趣味</span><span>→</span></a></li>
      <li><a href="./category.html?cat=mystery"><span>ミステリー</span><span>→</span></a></li>
      <li><a href="./category.html?cat=business"><span>ビジネス</span><span>→</span></a></li>
    </ul>
  `;

  document.body.append(btn, overlay, nav);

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
