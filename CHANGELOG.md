# Changelog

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
