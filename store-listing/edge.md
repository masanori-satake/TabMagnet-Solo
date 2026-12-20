# TabMagnet-Solo — Microsoft Edge アドオン掲載文（正本）

> **ストア側の現行文と 2026-12-09 に照合済みです。**
> このファイルは 2026-12-08 に README と `projects/app/_locales/` から起こした正本です。
> 短い説明の差異は意図したシリーズ標準化によるもので、この正本が正です。詳細説明は正本の方が正確ですが、ストア現行文にある Material 3 等の訴求は正本に無く、ストア現行文とは異なります。詳細説明はそのまま提出できる文ではないため、提出時はストア現行文を基に差分を確認してから反映してください。
> 名前と短い説明は `_locales` の値と一致させます（変更する場合は `_locales` とこのファイルを同時に直します）。

- ストア: Microsoft Edge アドオン
- 製品 ID（Partner Center）: `dcae7e5d-7156-4c22-9cd5-bbe93700833d`
- カテゴリ: Productivity（仕事効率化）
- 対応言語: 日本語 / English

## 日本語

### 名前（`_locales/ja` の `extensionName`）

TabMagnet-Solo - ドメイン・URLでタブを自動集約・整理

### 短い説明（`_locales/ja` の `extensionDescription`、75字）

散らかったタブをドメイン・URLごとに一瞬で集約・グループ化。複数ウィンドウから現在のウィンドウへ一括移動。標準はローカル（同期は任意・初期OFF）。

### 詳細説明

複数ウィンドウに散らかったタブを、磁石のように引き寄せて整理する拡張機能です。

ドメインや URL パターンをターゲットとして登録しておくと、すべてのウィンドウから一致するタブを現在のウィンドウへ集め、タブグループにまとめます。Jira、Slack、GitHub、社内ツールなど、同じサイトのタブがあちこちに散らばって探し回る時間をなくします。

主な機能:

- ドメイン・URL パターンによるタブの自動集約: 全ウィンドウを走査し、一致するタブを現在のウィンドウへ一括で集めてグループ化します。
- ワンクリック追加: 現在開いているタブのドメインから、新しいターゲットをその場で作成できます。
- シングルトングループ管理: 同じターゲットのグループは最新の1つだけを維持し、重複や散逸を防ぎます。
- 手動グループの保護: 接頭辞「🧲」のない手動作成グループは自動整理の対象にせず、そのまま残します。
- 重複タブの自動クローズ: 集約時に同じ URL の重複タブを閉じて、タブバーをすっきり保ちます。
- メモリ節約: 集約後にタブグループを自動で折りたたみ、タブをメモリから解放（破棄）する設定ができます。低スペックな端末や Chromebook でも軽快に動きます。
- 設定の入出力: ターゲットと設定を JSON 形式でクリップボードやファイルへ書き出し、読み込むことができます。

プライバシー:

標準では、設定とターゲット情報（名前、URL パターン、グループの色）はブラウザ内の `chrome.storage.local` にのみ保存されます。端末間同期を明示的に有効にした場合に限り、同じ情報が Chrome 管理の同期ストレージ `chrome.storage.sync` にも保存され、同じプロフィールでログインしている他の Chrome と共有されます（初期状態は OFF です）。開発者や第三者のサーバーへ、ユーザーデータや閲覧履歴を収集・送信することはありません。外部 API やトラッキングも使用しません。

外部ライブラリに依存しない Pure Vanilla JS で実装されており、軽量で、オフラインでも動作します。

## English

### Name (`extensionName` in `_locales/en`)

TabMagnet-Solo - Gather Tabs by Domain & URL

### Short description (`extensionDescription` in `_locales/en`, 111 characters)

Gather tabs by domain/URL into one window & group in 1 click. Local by default (sync optional, off by default).

### Detailed description

A tab manager that pulls scattered tabs together like a magnet.

Register domains or URL patterns as targets, and TabMagnet-Solo gathers matching tabs from every window into your current window and organises them into tab groups. No more hunting for the same site — Jira, Slack, GitHub, internal tools — across a dozen windows.

Key features:

- Gather by domain or URL pattern: scan all windows, pull matching tabs into the current window, and group them in one click.
- Add from the current tab: create a new target from the active tab's domain on the spot.
- Singleton groups: only the latest group per target is kept, so groups never duplicate or scatter.
- Manual groups stay safe: only groups prefixed with "🧲" are aggregated; groups you made by hand are left untouched.
- Duplicate tab cleaner: duplicate URLs are closed during aggregation, keeping the tab bar lean.
- Memory saver: optionally auto-collapse groups and discard tabs from memory after gathering, so even low-spec devices and Chromebooks stay fast.
- Import / export: back up or move your targets and settings as JSON via clipboard or file.

Privacy:

By default, settings and target definitions (names, URL patterns, group colours) are stored only in `chrome.storage.local` inside your browser. Only if you explicitly enable device sync are they also stored in `chrome.storage.sync`, Chrome-managed sync storage shared with other Chrome browsers signed in to the same profile (sync is off by default). No user data or browsing history is collected or sent to the developer or any third-party server. No external APIs, no tracking.

Built with pure vanilla JavaScript and zero external dependencies: lightweight, and fully usable offline.

## プライバシー関連の申告メモ

提出時に現行の申告フォームで再確認すること。実態と異なる申告はしない。

- 単一目的: ドメイン・URL パターンに基づいてタブを現在のウィンドウへ集約し、タブグループとして整理すること。
- 権限の理由:
  - `tabs`: 全ウィンドウのタブの URL を読み、ターゲットとの一致判定と移動・重複クローズを行うため。
  - `tabGroups`: 集約したタブをグループ化し、グループの色・折りたたみを管理するため。
  - `storage`: 設定とターゲット情報を保存するため（標準はローカル、同期は任意で初期 OFF）。
  - `sidePanel`: ターゲット一覧と設定をサイドパネルに表示するため。
- データ収集: 開発者による収集・送信はなし。タブの URL は一致判定のためにブラウザ内で読むだけで、外部へ送らない。任意同期を有効にした場合のみ、設定とターゲット情報が `chrome.storage.sync`（Chrome 管理）で同期される。
- リモートコード: 使用しない（すべてのコードはパッケージ内）。
- トラッキング / 解析: なし。
- プライバシーポリシー: 公開URL `https://masanori-satake.github.io/TabMagnet-Solo/privacy.html`（原稿はリポジトリ内 `projects/web/privacy.html`）。提出時は Partner Center に登録する公開 URL が現行ページを指しているか確認する。
- Edge 固有: 認証担当者向けメモが必要な場合は、単一目的と権限の理由（上記）をそのまま転記する。掲載文は Chrome 版と同一内容を正とし、片方だけ直さない。
