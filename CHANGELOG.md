# Changelog

## [1.26.8] - 2026-12-09

### English

- Reconciled the canonical store listing text under `store-listing/` with the live store text and recorded the result in its notes: the short-description differences are the intended series standardisation, and while the detailed description in the source of truth is the more accurate one, it lacks points the live text makes (such as Material 3) and differs from the live text, so it is not submission-ready as-is. No functional change, and no store submission for this version.

### 日本語

- ストア掲載文の正本（`store-listing/`）をストア側の現行文と照合し、結果を注記に反映した。短い説明の差異は意図したシリーズ標準化によるもので、詳細説明は正本の方が正確だが、ストア現行文にある Material 3 等の訴求が正本に無く現行文とは異なるため、そのまま提出できる文ではない旨を明記した。機能の変更はなく、この版はストアへ提出しない。

## [1.26.7] - 2026-12-08

### English

- Reworked the README into the series-standard bilingual form: badges and a language switcher at the top, then the full English text followed by the full Japanese text with the same sections. The Japanese side is no longer a short summary; it now covers the same ground as the English side, including group sets, the Chromebook and touch notes, and installation from source. Wording was checked against the implementation (manifest permissions, `_locales`, and the side-panel settings). No functional change, and no store submission for this version.

### 日本語

- README をシリーズ標準の二言語形式に整えた。冒頭にバッヂと言語切替を置き、英語全文のあとに同じ節構成の日本語全文を続ける形にした。日本語側は短いまとめではなくなり、グループセット、Chromebook とタッチ操作への配慮、ソースコードからのインストールまで、英語側と同じ内容を載せている。文言は実装（manifest の権限、`_locales`、サイドパネルの設定）と照合した。機能の変更はなく、この版はストアへ提出しない。

## [1.26.6] - 2026-12-08

### English

- Added the canonical store listing text under `store-listing/` (`chrome.md` and `edge.md`): name and short description matching `_locales`, detailed descriptions in Japanese and English, category, and privacy-declaration notes. The text was drafted from the README and `_locales` and has not yet been reconciled with the live store listing; that check happens at submission time. The root allowlist now permits `store-listing/`, and the README links to both files. No functional change, and no store submission for this version.

### 日本語

- ストア掲載文の正本を `store-listing/`（`chrome.md` と `edge.md`）に置いた。名前と短い説明（`_locales` と一致）、日英の詳細説明、カテゴリ、プライバシー関連の申告メモを含む。README と `_locales` から起こしたもので、ストア側の現行文とは未照合（照合は提出時に行う）。ルート許可リストに `store-listing/` を追加し、README から両ファイルへリンクした。機能の変更はなく、この版はストアへ提出しない。

## [1.26.5] - 2026-12-08

### English

- Added this changelog as part of the Solo/Duo/Jam consistency pass. Past releases are not backfilled; entries start with this version. The same pass inventoried the codebase for native `confirm()` / `alert()` calls and found none remaining — confirmations already use the extension's own dialogs, so no code change was needed there.

### 日本語

- Solo/Duo/Jam シリーズの不統一是正の一環として、この CHANGELOG を新設した。過去の版は遡って書かず、この版から記録を始める。あわせてブラウザ標準の `confirm()` / `alert()` の残存を棚卸ししたが、残っている箇所は無く、確認は既に拡張機能自前のダイアログで行われているため、コード側の変更は不要だった。
