# 🎵 Sanarium Audio

音の水族館 - 無料音素材配布サイト

## 概要

効果音（SE）・ジングル・BGMを配布する無料音素材サイトです。
Cloudflare Pages + R2 で静的ホスティングします。

---

## セットアップ手順

### 1. ローカル開発

```bash
# 依存関係をインストール
npm install

# 環境変数を設定
cp .env.example .env
# .env を編集して R2 URL などを設定

# 開発サーバー起動
npm run dev
```

### 2. Cloudflare R2 の設定

1. Cloudflare ダッシュボード → R2 → バケット作成
2. バケットを「パブリックアクセス」に設定
3. パブリック URL を `.env` の `VITE_R2_BASE_URL` に設定
4. `assets.json` をバケットのルートに配置（初回は空配列 `[]` でOK）

#### R2 のフォルダ構成

```
your-bucket/
  assets.json          ← 素材メタデータ一覧
  sounds/
    door-open-01.mp3
    door-open-01.wav
    footstep-wood-02.mp3
    ...
```

#### assets.json の形式

```json
[
  {
    "id": "001",
    "title": "ドアを開ける01",
    "category": "se",
    "tags": ["ドア", "開閉", "室内"],
    "duration": 2,
    "description": "木製ドアをゆっくり開ける音",
    "mp3_url": "https://your-bucket.r2.dev/sounds/door-open-01.mp3",
    "wav_url": "https://your-bucket.r2.dev/sounds/door-open-01.wav",
    "peaks": [0.1, 0.3, 0.8, 0.9, 0.7, 0.5, 0.4, 0.3, 0.2, 0.2],
    "uploadedAt": "2024-01-15"
  }
]
```

### 3. GitHub にプッシュ

```bash
git init
git add .
git commit -m "initial commit"
git remote add origin https://github.com/your-name/sanarium-audio.git
git push -u origin main
```

### 4. Cloudflare Pages に接続

1. Cloudflare ダッシュボード → Pages → プロジェクト作成
2. GitHub リポジトリを選択
3. ビルド設定:
   - **フレームワーク**: Vite
   - **ビルドコマンド**: `npm run build`
   - **出力ディレクトリ**: `dist`
4. 環境変数を設定:
   - `VITE_R2_BASE_URL` = R2 パブリック URL
   - `VITE_ADMIN_PASSWORD` = 管理画面パスワード

---

## 素材のアップロード方法

### 方法A: 管理画面（自動化）

`VITE_UPLOAD_WORKER_URL` を設定した場合:
1. `/admin` にアクセス（パスワード認証あり）
2. フォームに入力してアップロード

### 方法B: 手動アップロード（推奨・シンプル）

`VITE_UPLOAD_WORKER_URL` 未設定の場合:
1. `/admin` でフォーム入力 → 「アップロード」をクリック
2. 表示されたJSONを `assets.json` に追記
3. MP3/WAVファイルを R2 の `sounds/` フォルダに手動アップロード
4. R2 の `assets.json` を更新

---

## ディレクトリ構成

```
sanarium-audio/
├── src/
│   ├── App.jsx                 ← ルーティング
│   ├── main.jsx                ← エントリーポイント
│   ├── components/
│   │   ├── Header.jsx          ← ナビゲーション
│   │   ├── Footer.jsx          ← フッター
│   │   ├── SoundCard.jsx       ← サウンドカード
│   │   ├── WaveformPlayer.jsx  ← 波形プレイヤー
│   │   ├── FloatingPlayer.jsx  ← フローティングプレイヤー
│   │   └── DownloadModal.jsx   ← ダウンロードモーダル
│   ├── pages/
│   │   ├── HomePage.jsx        ← トップページ
│   │   ├── SearchPage.jsx      ← 検索・フィルター
│   │   ├── CategoryPage.jsx    ← カテゴリ一覧
│   │   ├── AdminPage.jsx       ← 管理画面
│   │   └── StaticPages.jsx     ← 規約・お問合せ・タグ
│   ├── hooks/
│   │   ├── usePlayer.js        ← 音楽プレイヤー状態
│   │   └── useR2Assets.js      ← R2データ取得
│   ├── data/
│   │   └── config.js           ← 設定・サンプルデータ
│   └── styles/
│       └── global.css          ← グローバルスタイル
├── .env.example
├── .gitignore
├── index.html
├── package.json
└── vite.config.js
```

---

## カスタマイズ

### テーマカラーの変更

`src/styles/global.css` の CSS 変数を編集:

```css
:root {
  --color-primary: #1aada8;    /* メインカラー */
  --color-primary-dark: #0f8a86;
  --color-primary-light: #e1f5f4;
}
```

### カテゴリの追加

`src/data/config.js` の `CATEGORIES` 配列に追加:

```js
{ id: 'voice', label: 'ボイス', icon: '🎤', description: 'ボイス素材' }
```

### タグの追加

`src/data/config.js` の `POPULAR_TAGS` 配列に追加。

---

## 技術スタック

- **フロントエンド**: React 18 + Vite
- **ルーティング**: React Router v6
- **波形表示**: WaveSurfer.js v7
- **ホスティング**: Cloudflare Pages
- **ストレージ**: Cloudflare R2
- **スタイル**: CSS Variables（テーマ対応）
