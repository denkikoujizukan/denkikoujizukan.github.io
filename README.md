# 電気工事図鑑｜第二種電気工事士 過去問道場

無料の静的練習サイト。オリジナル28問、公式PDF参照75問。進捗・誤答・お気に入りはブラウザに保存。公式問題は原本リンク参照。

GitHub Pages の main/root を使用。検索計測は URL プレフィックス、GA4 はユーザーが同意した場合のみ。QAは `?qa=1` で計測対象外。

## 更新時の確認
- `node scripts/render-static.mjs`：問題バンクから年度別一覧と検索向けHTMLを再生成
- `node scripts/verify-bank.mjs`：問題ID・選択肢・令和8年度上期・下期公式解答キー・出典・サイトマップ・計測ID検証
- `node scripts/test-app.mjs`：全問の描画・正誤・お気に入り・年度別モード・中断記録保護の動作テスト
- 公式問題・図面・選択肢は電気技術者試験センターのPDF原本を参照。解説・模式図は独自作成。

- `node scripts/render-materials.mjs`: question-linked lesson pages from materials-data.json. Re-run after render-static.

## 資格別道場の追加（2026-12-31）
- 第二種の公式過去問を最初のランダム10問に使用。独自28問は明確な「オリジナル理解度チェック」に分ける。
- 資格一覧: qualifications.html。第一種12問・電験三種16問・給水装置12問はすべて独自問題の理解度チェック。公式過去問の原本・解答は試験機関にリンク。公式問題を収録するまでは「過去問」モードとして出さない。
- 追加データは qualifications-data.json。資格ごとのslug、正式名、分野、選択肢数、公式試験概要/過去問URL、正答、解説3段階と図を登録。既存二種の保存キーはそのまま保ち、追加資格は denki-qualification-v1:slug で分離。
- node scripts/render-static.mjs で資格一覧と各公開ページ・sitemap・GA許可パスも再生成。node scripts/test-qualifications.mjs で分野・出典・選択肢・ID・SEO・計測経路を検証すること。既存 verify-bank/test-app も通す。
- 今後: 電工一種/電験三種/給水の公式過去問（使用条件・年度・回・問題番号・答え・出典を厳密確認）、電気工事施工管理技士1・2級、消防設備士甲4/乙4/乙7、工事担任者（デジタル/総合通信等）、管工事施工管理技士1・2級、排水設備工事責任技術者（地域差に注意）、配管技能士1・2級。不完全な空の資格ページは公開しない。
- QA時は隔離したブラウザで計測拒否/遮断、qa=1を併用。画面・原典・正答を確認し、実際の学習と誤ってGA計測しない。
