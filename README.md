# TabMagnet-Solo - Smart Tab Manager & Domain Organizer

[![version](https://img.shields.io/badge/version-1.26.10-blue)](projects/app/manifest.json)
[![Chrome Web Store](https://img.shields.io/chrome-web-store/v/lffgddghjafcjpfjdpknhfbonhnkdlmc?logo=google-chrome&logoColor=white&label=Chrome%20Web%20Store)](https://chromewebstore.google.com/detail/tabmagnet-solo/lffgddghjafcjpfjdpknhfbonhnkdlmc)
[![License](https://img.shields.io/badge/license-MIT-green)](LICENSE)
[![Privacy: Local by default](https://img.shields.io/badge/Privacy-Local%20by%20default-brightgreen)](https://masanori-satake.github.io/TabMagnet-Solo/privacy.html)

<p align="center">
  <strong>Language / 言語:</strong> <a href="#english">English</a> | <a href="#japanese">日本語</a>
</p>

ストア掲載文の正本 / Store listing copy: [Chrome](store-listing/chrome.md) / [Edge](store-listing/edge.md)

---

<a id="english"></a>

## English

~ A lightweight, privacy-focused Chrome extension that pulls scattered tabs together, like a magnet, into groups for each domain or site ~

### Overview

Do you end up with dozens of tabs scattered across several browser windows? **TabMagnet-Solo** gathers the tabs for the sites you choose — by domain or URL pattern — from every window into the current window, and puts them into a tab group, all with one click. It is a small, privacy-first helper for keeping a crowded tab bar tidy.

### Key Features

- **Gather by domain or URL pattern**: Register a target (a name, a URL pattern, and a group colour), and one click pulls every matching tab from all windows into the current window and groups them.
- **One group per target**: Each target keeps a single tab group, marked with the `🧲` prefix. Running it again updates that same group instead of creating a new one.
- **Group sets**: Targets can be organised into sets, so you can keep different collections for different kinds of work.
- **Add from the current tab**: Create a new target from the domain of the tab you are looking at, without typing the pattern yourself.
- **Your own groups stay untouched**: By default, tab groups you made by hand (without the `🧲` prefix) are left alone. An option can include them if you want.
- **Close duplicates**: Optionally close tabs that share the same URL while gathering, keeping one copy of each.
- **Save memory**: Optionally collapse the group after gathering and discard the collected tabs from memory, which helps on low-spec devices. A discarded tab reloads when you open it again.
- **Import / export**: Back up or move your settings and targets as JSON, either through a file or the clipboard.
- **Material 3 design**: The side panel follows Google's Material Design 3, with large touch targets that are easy to tap.

### 🔒 Privacy & Security

- **Local by default, sync only if you turn it on**: Settings and target definitions (names, URL patterns, and group colours) are stored in `chrome.storage.local` by default. Only if you explicitly enable device sync are they also stored in `chrome.storage.sync`, the Chrome-managed sync storage tied to your browser profile, so they can be shared with other Chrome browsers signed in to the same profile. Sync is off by default.
- **No data collection by the developer**: The developer does not collect, track, or receive your data or browsing history, and the extension makes no calls to external APIs or tracking servers. When optional sync is on, Chrome synchronises only the configuration data described above through `chrome.storage.sync`.
- **No third-party libraries**: The extension is written in plain JavaScript with no external libraries, which keeps it light and easy to check.

### Chromebook and Touch-Friendly

TabMagnet-Solo is made to stay fast and reliable on modest hardware, including low-spec Chromebooks and tablet screens:

- **Lightweight**: With no external dependencies, it uses little memory and responds right away.
- **Works offline**: Gathering tabs needs no network, so it also works in restricted networks, in other environments with limited connectivity, or fully offline.
- **Touch-ready**: Buttons are at least 48×48px, so they are hard to tap by mistake on a touchscreen.
- **Minimal permissions**: It asks only for the permissions it needs (`tabs`, `tabGroups`, `storage`, and `sidePanel`).

### Installation

#### Install from the Chrome Web Store (recommended)

Get the extension from the [Chrome Web Store](https://chromewebstore.google.com/detail/tabmagnet-solo/lffgddghjafcjpfjdpknhfbonhnkdlmc).

#### Install from source

1. Download or clone this repository.
2. Open Chrome and go to `chrome://extensions`.
3. Turn on "Developer mode" in the top right.
4. Click "Load unpacked" and select the `projects/app` folder.

### Disclaimer

This software is an open-source project by an individual developer and is provided "as is", without warranty. The developer accepts no responsibility for any damage arising from its use. Please use it at your own risk.

---

<a id="japanese"></a>

## 日本語

〜 散らかったタブを、磁石のようにドメイン・サイトごとのグループへ集める、軽量でプライバシー重視の Chrome 拡張機能 〜

### 概要

開いたタブが、複数のブラウザウィンドウに散らばって増えすぎてしまうことはありませんか。**TabMagnet-Solo** は、指定したドメインや URL パターンに合うタブを、すべてのウィンドウから現在のウィンドウへワンクリックで集め、タブグループにまとめます。増えすぎたタブバーをすっきりさせるための、小さくてプライバシー重視の道具です。

### 主な機能

- **ドメイン・URL パターンで集約**: ターゲット（名前、URL パターン、グループの色）を登録しておくと、ワンクリックで全ウィンドウから合うタブを現在のウィンドウへ集め、グループ化します。
- **ターゲットごとにグループは1つ**: 各ターゲットのタブグループは、`🧲` の接頭辞が付いた1つだけを保ちます。もう一度実行しても新しいグループは作らず、同じグループを更新します。
- **グループセット**: ターゲットをセットに分けて管理できるので、作業の種類ごとに使い分けられます。
- **表示中のタブから追加**: 今見ているタブのドメインから、パターンを手で入力しなくても新しいターゲットを作れます。
- **手作りのグループは崩さない**: 標準では、`🧲` の接頭辞がない手動作成のタブグループには触れません。設定で含めることもできます。
- **重複タブを閉じる**: 集約のときに、同じ URL のタブを1つだけ残して他を閉じる設定があります。
- **メモリ節約**: 集約後にグループを折りたたみ、集めたタブをメモリから解放（Discard）する設定があります。性能の控えめな端末でも軽く使えます。解放したタブは、次に開いたときに再読み込みされます。
- **設定の入出力**: 設定とターゲットを JSON 形式で、ファイルまたはクリップボード経由でバックアップ・移行できます。
- **Material 3 デザイン**: サイドパネルは Google の Material Design 3 に沿い、タップしやすい大きめのボタンを使っています。

### 🔒 プライバシーとセキュリティ

- **標準はローカル保存、同期は有効にした場合のみ**: 設定と集約ターゲットの情報（名前、URL パターン、グループの色）は、標準では `chrome.storage.local` に保存されます。端末間同期を明示的に有効にした場合のみ、ブラウザプロフィールに関連付けられた Chrome 管理の同期ストレージ `chrome.storage.sync` にも保存され、同じプロフィールでログインしている他の Chrome ブラウザと共有されます。同期は初期状態では OFF です。
- **開発者によるデータ収集なし**: 開発者がユーザーデータや閲覧履歴を収集・追跡・受信することはなく、外部 API やトラッキングサーバーへの通信もありません。任意の同期を有効にした場合、Chrome は上記の設定データのみを `chrome.storage.sync` 経由で同期します。
- **外部ライブラリなし**: 外部ライブラリを使わない素の JavaScript で書かれているため、軽量で中身を確認しやすくなっています。

### Chromebook とタッチ操作への配慮

TabMagnet-Solo は、低スペックの Chromebook やタブレット画面を含む、性能の控えめな端末でも速く安定して使えるよう作られています。

- **軽量**: 外部依存がないため、メモリ使用量が少なく、すぐに反応します。
- **オフラインでも動作**: タブの集約にネットワークは不要です。制限の多いネットワークや他環境、完全なオフラインでも使えます。
- **タッチ操作に配慮**: ボタンは 48×48px 以上あり、タッチスクリーンでも押し間違えにくくなっています。
- **最小限の権限**: 必要な権限（`tabs`、`tabGroups`、`storage`、`sidePanel`）だけを求めます。

### インストール方法

#### Chrome ウェブストアから（推奨）

[Chrome ウェブストア](https://chromewebstore.google.com/detail/tabmagnet-solo/lffgddghjafcjpfjdpknhfbonhnkdlmc) からインストールしてください。

#### ソースコードから

1. このリポジトリをダウンロードまたはクローンします。
2. Chrome で `chrome://extensions` を開きます。
3. 右上の「デベロッパーモード」を ON にします。
4. 「パッケージ化されていない拡張機能を読み込む」をクリックし、`projects/app` フォルダを選択します。

### 免責事項

本ソフトウェアは個人開発によるオープンソースプロジェクトであり、無保証です。利用により生じたいかなる損害についても、開発者は一切の責任を負いません。自己責任でご利用ください。
