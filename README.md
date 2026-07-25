# スロット記録 Web アプリ

パチスロ打ちながら小役回数・リバースポイントなどを記録する個人用 PWA（React + Vite）。

## 開発

```bash
npm install
npm run dev
```

## ビルド

```bash
npm run build
npm run preview
```

成果物は `dist/` に出力されます。`public/staticwebapp.config.json` も `dist` に含まれます。

## Azure Static Web Apps への手動デプロイ

### 前提

- [Azure Static Web Apps](https://learn.microsoft.com/azure/static-web-apps/) リソースを作成済み
- [Azure Static Web Apps CLI](https://azure.github.io/static-web-apps-cli/)（`swa`）をインストール済み、または Azure Portal からアップロード

### 手順（SWA CLI）

1. ビルド: `npm run build`
2. デプロイ（初回は `deployment_token` を Azure Portal → SWA → 「デプロイ トークン管理」から取得）:

```bash
swa deploy ./dist --deployment-token <YOUR_DEPLOYMENT_TOKEN>
```

または対話式:

```bash
swa deploy ./dist
```

3. リポジトリ直下の [`staticwebapp.config.json`](staticwebapp.config.json) により、クライアントルーティング（`/play/:machineId` など）が `index.html` にフォールバックされます。デプロイ時に SWA にこの設定が反映されるよう、Portal で「構成」→ 必要に応じて同内容を確認してください（Git 連携デプロイ時はルートの JSON が自動適用されます）。

### Portal から zip デプロイする場合

`dist` フォルダの中身を zip にし、Static Web Apps の管理画面からアップロードします（`staticwebapp.config.json` はビルド時に `dist` に含まれます）。

## データ

- 記録はブラウザの **localStorage** のみ（キー: `slotwebapp:v1:session`）
- 「リセット」で削除。サーバー同期はありません

## 機種の追加

1. `src/machines/` に定義ファイルを追加
2. `src/machines/registry.ts` に登録

パイロット機種: `src/machines/superLeoAce2.ts`
