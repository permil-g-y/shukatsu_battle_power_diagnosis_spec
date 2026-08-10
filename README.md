# 就活戦闘力診断

3分で判定。あなたの就活戦闘力は何点？

24問の診断で6能力（自己分析力・企業攻略力・ES力・面接力・行動力・AI就活力）を採点し、総合戦闘力 / RANK / 就活タイプ / 強み・弱み / 次のBOSS / 今やるべき3つを表示するフロントエンドのみのMVP。

詳細仕様は `shukatsu_battle_power_diagnosis_spec.md` を参照。

## 開発

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # 型チェック + 本番ビルド (dist/)
```

## 環境変数

```env
# .env（未設定の場合、LINEボタンはデモ用モーダルを表示）
VITE_LINE_URL=https://line.me/...
```

## 構成

- `src/data/` — 質問・能力別テキスト・タイプ・BOSSなどの静的データ
- `src/lib/` — 採点ロジック（scoring）・結果生成（resultEngine）・localStorage・アナリティクス
- `src/components/` — パワーコア / レーダーチャート / ランクバッジ 等のUI部品
- `src/pages/` — TOP → 属性入力 → 診断説明 → 24問 → 診断中演出 → 結果

診断結果は `localStorage`（key: `shukatsu-battle-diagnosis-v1`）に保存され、再訪時にTOPから「前回の診断結果を見る」で復元できる。

アナリティクスは `src/lib/analytics.ts` の `track()` に集約済み。GA / Meta Pixel導入時はこの関数に送信処理を追加するだけでよい。
