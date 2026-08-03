# S.COMPANY AI実行支援型コーチング LP

人間コーチとAI実行支援システムを組み合わせた、S.COMPANYの契約者向けサービスLPです。React、TypeScript、Vite、通常のCSSで構成しています。外部フォント、画像、UIライブラリは使用していません。

## 公開URL

GitHub Pages: `https://personsalt.github.io/s-company-coaching-lp/`

`main` ブランチへpushすると、`.github/workflows/deploy-pages.yml` が静的版を再生成して自動公開します。

## 起動方法

Node.js 20以上を想定しています。

```bash
npm install
npm run dev
```

開発サーバーの初期URLは `http://127.0.0.1:5173/` です。

## 検証・ビルド

```bash
npm run lint
npm run typecheck
npm run build
npm run build:static
npm run preview
```

本番ビルドは `dist/` に出力されます。

### サーバーなしでデザインを確認する

`static/index.html` はCSSとJavaScriptを1ファイルに内包した確認用ファイルです。ブラウザーで直接開けます。最新の実装から再生成する場合は次を実行してください。

```bash
npm run build:static
```

## 主要な編集箇所

- `src/data/content.ts`: FAQ、比較表、プログラム、機能説明など、更新頻度の高い文言
- `src/config.ts`: 無料相談URL、フォーム送信先、法務文書URL
- `src/App.tsx`: セクション構成とページ固有のコピー
- `src/styles.css`: デザイントークン、レスポンシブスタイル、モーション
- `index.html`: title、description、OGP、canonical、Service構造化データ

## CTAとフォームの設定

現在の主要CTAはページ内の `#consultation` へ移動します。外部の予約サービスを使う場合は、`src/config.ts` の `consultationUrl` を実URLへ差し替えてください。

フォームはFormSubmitと接続し、`scompany@scompany2027.com` へ転送します。氏名、メール、属性、相談内容、同意のバリデーション、ハニーポット、FormSubmit標準のCAPTCHAを使用します。初回は受信先に届く確認メール内のリンクを開き、フォームを有効化する必要があります。

## 実装内容

- スティッキーヘッダー、モバイルメニュー、セクションアンカー
- ヒーローの契約者専用ダッシュボードモック
- Goal / Design / Execute / Learnの実行ループ
- 人間コーチとAIの役割比較
- 朝・日中・夜・週次の利用タイムライン
- Today / Goals / AI Coach / Review / Human Coachの5画面を切り替えられるアプリモック
- 代替サービス比較、対象利用シーン、90日プログラム
- Responsible AIの説明、キーボード操作可能なFAQ
- 明示的なlabel、エラー表示、フォーカス制御を含む無料相談フォーム
- `prefers-reduced-motion` 対応、JSが遅延しても本文を読める構造

## 公開前TODO

- [ ] `src/config.ts` の `consultationUrl` を実際の予約URLへ変更する
- [ ] FormSubmitから `scompany@scompany2027.com` に届く初回確認メールの有効化リンクを開く
- [ ] 正式なプライバシーポリシーとお問い合わせ先のURLを設定する
- [ ] 公開ドメインに配置し、canonical URLが正しく解決されることを確認する
- [ ] OGP画像を制作する場合は、実在する画像の `og:image` を `index.html` へ追加する
- [ ] 料金、募集時期、提供条件の正式決定後、FAQとフォーム周辺の文言を更新する
- [ ] 本番環境で最終的なプライバシー・セキュリティレビューを実施する

## 開発時の検証結果

- `npm run lint`: 成功
- `npm run typecheck`: 成功
- `npm run build`: 成功
- Chrome headlessで375px、768px、1024px、1440pxを検証：横スクロールなし
- CTAのアンカー対象：欠落なし
- モバイルメニュー（開閉・Escape）、FAQ、アプリタブ、フォームバリデーション：正常
- 実行時の重大なコンソールエラー：なし

## 合理的に置いた仮定

- ロゴデータ未提供のため、`S.COMPANY` の文字ロゴを使用
- 実績・料金・提供開始日・認証情報は未提供のため、表示せず「準備中」とした
- 画像資産がないため、CSSとSVGアイコンでアプリモックと図解を作成
- 専用アプリのUIは開発中イメージとし、画面上に注記を明記
