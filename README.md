# 電気工事図鑑｜第二種電気工事士 過去問道場

無料の静的練習サイト。オリジナル28問、公式PDF参照54問。進捗・誤答・お気に入りはブラウザに保存。公式問題は原本リンク参照。

GitHub Pages の main/root を使用。検索計測は URL プレフィックス、GA4 はユーザーが同意した場合のみ。QAは `?qa=1` で計測対象外。

## 更新時の確認
- `node scripts/render-static.mjs`：問題バンクから年度別一覧と検索向けHTMLを再生成
- `node scripts/verify-bank.mjs`：問題ID・選択肢・令和8年度上期・下期公式解答キー・出典・サイトマップ・計測ID検証
- `node scripts/test-app.mjs`：全問の描画・正誤・お気に入り・年度別モード・中断記録保護の動作テスト
- 公式問題・図面・選択肢は電気技術者試験センターのPDF原本を参照。解説・模式図は独自作成。

- `node scripts/render-materials.mjs`: question-linked lesson pages from materials-data.json. Re-run after render-static.
