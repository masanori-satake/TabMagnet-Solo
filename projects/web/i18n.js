const translations = {
  en: {
    title: "TabMagnet-Solo - Local-only tab aggregation tool for Chrome",
    description: "Aggregates specific tabs like a magnet into the current window using URL patterns. Privacy-focused and works completely offline.",
    usage: "Usage",
    privacy: "Privacy Policy",
    tagline: "〜Aggregates specific tabs like a magnet into the current window〜",
    cta: "Add to Chrome Web Store",
    projectOverview: "Project Overview",
    overviewText:
      "TabMagnet-Solo is a tab management tool engineered for high privacy and ultimate lightweight performance. It runs seamlessly on Windows, macOS, Chromebooks, and tablet environments alike. It identifies specific tabs (e.g., Jira, Slack) scattered across multiple windows based on URL patterns and aggregates them into the current window as a group.",
    features: "Features",
    featureAggregation: "Smart Aggregation",
    featureAggregationText:
      "Scans all windows and moves tabs matching specified URL patterns to the current window instantly.",
    featureLightweight: "High Performance & Reliability",
    featureLightweightText:
      "Zero-dependency design with Pure Vanilla JS. Operates smoothly and stably even in low-memory Chromebooks, touch/tablet modes, and offline or bandwidth-restricted school/office environments.",
    featureLocal: "Local by Default",
    featureLocalText:
      "Data is stored in the browser's chrome.storage.local by default. Only if you enable device sync (off by default) is it also kept in chrome.storage.sync; nothing is ever sent to the developer.",
    featureM3: "Material 3 UI",
    featureM3Text:
      "Adopts Google Material 3 (M3) design. Operates comfortably in the side panel for a seamless workflow.",
    featureProtection: "Tab Group Protection",
    featureProtectionText:
      "Groups without the 🧲 prefix are automatically protected, preventing manual groups from being accidentally disbanded.",
    featureAddFromDomain: "Add from Domain",
    featureAddFromDomainText:
      "Create a new target instantly from the current tab's domain with a single click.",
    featurePortability: "Data Portability",
    featurePortabilityText:
      "Export and import your settings via clipboard or JSON files to use them across different environments.",
    install: "How to Install",
    installStep1: "Access the Chrome Web Store.",
    installStep2: 'Click the "Add to Chrome" button.',
    installStep3:
      "Click the extension icon to open the side panel and start organizing your tabs.",
    copyright: "© 2026 TabMagnet-Solo. All rights reserved.",
    privacyTitle: "Privacy Policy - TabMagnet-Solo",
    usageTitle: "Usage - TabMagnet-Solo",
    backToHome: "Back to Home",
    privacyPolicy: "Privacy Policy",
    usageGuide: "Usage Guide",
    langEn: "English",
    langJa: "日本語",
    privacyMeta: "Target extension: TabMagnet-Solo / Last updated: 2026-12-20 / Developer: masanori-satake",
    privacyBadge: "Local by default (sync is optional and off by default)",
    privacyHeader1: "1. Basic policy",
    privacyText1: "The developer does not collect any user data. TabMagnet-Solo contains no telemetry, analytics, advertising, or tracking, and it makes no external network requests. By default it works entirely on your device; the only communication is the opt-in device sync described in section 3.",
    privacyHeader2: "2. Data handled and where it is stored",
    privacyText2: "Your group sets (target names, URL patterns, and group colours), settings, and the titles of protected tab groups are stored in chrome.storage.local on your device. To gather tabs, the extension reads the URLs of open tabs and the titles of tab groups in memory only; your browsing history is not recorded or stored. Settings export/import happens only when you run it, to a JSON file or the clipboard.",
    privacyHeader3: "3. External transmission",
    privacyText3: "None by default. Only if you explicitly enable device sync (off by default) are your settings and group sets also stored in chrome.storage.sync, the browser provider's account sync storage, so they can be shared with your other browsers signed in to the same profile. The developer never receives this data, and no other external transmission takes place.",
    privacyHeader4: "4. Permissions and their purposes",
    privacyText4: "tabs: to find tabs matching your URL patterns across windows and move, group, discard, or close duplicates as you configured. tabGroups: to create and update the tab groups for your targets and to recognise protected groups. storage: to save settings and group sets in chrome.storage.local, and in chrome.storage.sync only when device sync is enabled. sidePanel: to show the TabMagnet panel in Chrome's side panel.",
    privacyHeader5: "5. Retention and deletion",
    privacyText5: "Local data remains until you delete it in the extension, uninstall the extension, or clear the browser's extension data. If device sync is enabled, the synced copy remains in chrome.storage.sync under your browser profile until it is overwritten or deleted through the browser provider's account controls; turning sync off stops further synchronisation from that device.",
    privacyHeader6: "6. Disclosure to third parties",
    privacyText6: "The developer does not provide your data to third parties. The only outside service involved is the browser provider's sync storage, and only when you enable device sync.",
    privacyHeader7: "7. Changes to this policy",
    privacyText7: "If this policy changes, the updated text will be published on this page with a new last-updated date.",
    privacyHeader8: "8. Contact",
    privacyText8: "Questions about privacy are welcome via GitHub Issues:",
    usageHeader1: "1. Registering Targets",
    usageText1:
      "Open the side panel and click 'New Target' or 'From Tab Domain'. Enter a name and URL patterns (e.g., *google.com) to define what tabs should be aggregated.",
    usageHeader2: "2. Executing Aggregation",
    usageText2:
      "Click the 'Execute' (magnet icon) button next to a target. All matching tabs from any window will be moved to your current window and grouped.",
    usageHeader3: "3. Group Management",
    usageText3:
      "The extension automatically manages tab groups. When you re-execute, it updates the group and maintains a clean workspace.",
    top: "Top",
  },
  ja: {
    title: "TabMagnet-Solo - 特定のタブを現在のウィンドウに集約するローカル完結型ツール",
    description: "URLパターンに基づいて特定のタブを磁石のように現在のウィンドウへ集約。プライバシー重視で完全にオフラインで動作します。",
    usage: "使い方",
    privacy: "プライバシーポリシー",
    tagline: "〜特定のタブを磁石のように現在のウィンドウへ一括集約〜",
    cta: "Chrome ウェブストアで追加",
    projectOverview: "プロジェクト概要",
    overviewText:
      "TabMagnet-Soloは、プライバシーと圧倒的な軽量さを追求して設計されたタブ管理ツールです。WindowsやmacOSはもちろん、低メモリなChromebookやタブレット環境でも快適に動作。複数のウィンドウに散らばった特定のタブ（例: Jira, Slack, 社内ツール等）をURLパターンで識別し、磁石のように現在のウィンドウへ一括集約してグループ化します。",
    features: "特徴",
    featureAggregation: "スマート集約",
    featureAggregationText:
      "全ウィンドウをスキャンし、指定したURLパターンに一致するタブを即座に現在のウィンドウへ移動します。",
    featureLightweight: "圧倒的な軽さと信頼性",
    featureLightweightText:
      "Pure Vanilla JSによるゼロ依存設計。メモリ制限のあるChromebookや学校・オフィスの帯域制限・オフライン環境、タッチ操作でもスムーズかつ安定して動作します。",
    featureLocal: "標準はローカル",
    featureLocalText:
      "データは標準ではブラウザ内の chrome.storage.local に保存されます。端末間同期を有効にした場合のみ（初期OFF）chrome.storage.sync にも保存され、開発者へ送信されることはありません。",
    featureM3: "Material 3 UI",
    featureM3Text:
      "Google Material 3 (M3) デザインを採用。サイドパネルで作業を邪魔せず、快適に操作できます。",
    featureProtection: "タブグループ保護",
    featureProtectionText:
      "🧲接頭辞のないグループは自動的に保護され、手動で作成したグループが誤って解体されるのを防ぎます。",
    featureAddFromDomain: "ドメインから追加",
    featureAddFromDomainText:
      "現在開いているタブのドメインから、ワンクリックですぐに集約ターゲットを作成できます。",
    featurePortability: "ポータビリティ",
    featurePortabilityText:
      "設定データをクリップボードやJSONファイル経由でエクスポート・インポートでき、環境移行も簡単です。",
    install: "インストール方法",
    installStep1: "Chrome ウェブストアにアクセスします。",
    installStep2: "「Chromeに追加」ボタンをクリックします。",
    installStep3:
      "拡張機能アイコンをクリックしてサイドパネルを開き、タブの整理を開始しましょう。",
    copyright: "© 2026 TabMagnet-Solo. All rights reserved.",
    privacyTitle: "プライバシーポリシー - TabMagnet-Solo",
    usageTitle: "使い方 - TabMagnet-Solo",
    backToHome: "ホームに戻る",
    privacyPolicy: "プライバシーポリシー",
    usageGuide: "使い方",
    langEn: "English",
    langJa: "日本語",
    privacyMeta: "対象拡張機能: TabMagnet-Solo / 最終更新日: 2026-12-20 / 開発者: masanori-satake",
    privacyBadge: "標準はローカル（同期は任意・初期OFF）",
    privacyHeader1: "1. 基本方針",
    privacyText1: "開発者はユーザーデータを一切収集しません。TabMagnet-Solo にはテレメトリ、アクセス解析、広告、追跡の仕組みはなく、外部へのネットワーク通信も行いません。標準ではお使いの端末内だけで動作し、通信は第3節に記した任意の端末間同期だけです。",
    privacyHeader2: "2. 扱うデータと保存場所",
    privacyText2: "グループセット（ターゲットの名前、URLパターン、グループの色）、設定、保護対象タブグループの名前は、お使いの端末内の chrome.storage.local に保存されます。タブを集約するため、開いているタブのURLやタブグループの名前をメモリ上でのみ読みます。閲覧履歴が記録・保存されることはありません。設定のエクスポート／インポートは、利用者が実行した場合にのみ、JSONファイルやクリップボードに対して行われます。",
    privacyHeader3: "3. 外部送信",
    privacyText3: "標準では一切ありません。利用者が明示的に端末間同期を有効にした場合のみ（初期OFF）、設定とグループセットがブラウザ提供元のアカウント同期ストレージである chrome.storage.sync にも保存され、同じプロフィールでログインしている他のブラウザと共有されます。開発者がこのデータを受け取ることはなく、これ以外の外部送信もありません。",
    privacyHeader4: "4. 権限の利用目的",
    privacyText4: "tabs: URLパターンに一致するタブを全ウィンドウから探し、設定に従って移動・グループ化・メモリ解放・重複を閉じるため。tabGroups: ターゲット用のタブグループを作成・更新し、保護対象グループを見分けるため。storage: 設定とグループセットを chrome.storage.local に保存するため（端末間同期を有効にした場合のみ chrome.storage.sync にも保存します）。sidePanel: Chrome のサイドパネルに TabMagnet の画面を表示するため。",
    privacyHeader5: "5. 保持と削除",
    privacyText5: "ローカルのデータは、拡張機能内で削除するか、拡張機能をアンインストールするか、ブラウザの拡張機能データを削除するまで残ります。端末間同期を有効にしている場合、同期されたコピーはブラウザプロフィール配下の chrome.storage.sync に残り、上書きされるか、ブラウザ提供元のアカウント管理から削除されるまで保持されます。同期をOFFにすると、その端末からの同期は止まります。",
    privacyHeader6: "6. 第三者提供",
    privacyText6: "開発者がユーザーデータを第三者に提供することはありません。関与する外部サービスは、端末間同期を有効にした場合のブラウザ提供元の同期ストレージだけです。",
    privacyHeader7: "7. ポリシーの変更",
    privacyText7: "本ポリシーを変更する場合は、最終更新日を改めて本ページに掲載します。",
    privacyHeader8: "8. 問い合わせ",
    privacyText8: "プライバシーに関するご質問は GitHub Issues へお願いします:",
    usageHeader1: "1. ターゲットの登録",
    usageText1:
      "サイドパネルを開き、「新規作成」または「タブのドメインで作成」をクリックします。名前とURLパターン（例: *google.com）を入力して、集約したいタブの条件を設定します。",
    usageHeader2: "2. 集約の実行",
    usageText2:
      "ターゲットの横にある「実行（磁石アイコン）」ボタンをクリックします。別ウィンドウにあるものも含め、条件に一致するすべてのタブが現在のウィンドウに集約され、グループ化されます。",
    usageHeader3: "3. グループ管理",
    usageText3:
      "拡張機能は自動的にグループを管理します。再度実行すると、既存のグループを更新し、常に整理されたワークスペースを維持します。",
    top: "トップ",
  },
};

/**
 * ページ内のテキストとメタタグを現在の言語設定に合わせて更新する
 */
function applyTranslations() {
  const userLang = navigator.language.startsWith("ja") ? "ja" : "en";
  const lang = localStorage.getItem("preferred-lang") || userLang;
  const t = translations[lang];

  // 言語属性の更新
  document.documentElement.lang = lang;

  // 一般的な要素の更新
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (t[key]) {
      if (el.tagName === "INPUT" || el.tagName === "TEXTAREA") {
        el.placeholder = t[key];
      } else {
        el.textContent = t[key];
      }
    }
  });

  // タイトルとメタディスクリプションの更新
  const pageKey = document.body.dataset.page;
  const titleKey = pageKey ? `${pageKey}Title` : "title";
  const finalTitle = t[titleKey] || t.title;

  document.title = finalTitle;

  const metaTitle = document.querySelector('meta[name="title"]');
  if (metaTitle) metaTitle.setAttribute("content", finalTitle);

  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc && t.description) metaDesc.setAttribute("content", t.description);

  // 言語切り替えボタンの状態更新
  document.querySelectorAll(".lang-switch").forEach((btn) => {
    const isActive = btn.dataset.lang === lang;
    btn.classList.toggle("active", isActive);
    btn.setAttribute("aria-pressed", isActive);
  });
}

document.addEventListener("DOMContentLoaded", () => {
  applyTranslations();

  document.querySelectorAll(".lang-switch").forEach((btn) => {
    btn.addEventListener("click", () => {
      localStorage.setItem("preferred-lang", btn.dataset.lang);
      applyTranslations();
    });
  });
});
