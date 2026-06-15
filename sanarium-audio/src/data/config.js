/* ==========================================
   config.js
   Cloudflare R2のベースURL等を設定する
   本番環境では環境変数 VITE_R2_BASE_URL を設定すること
   ========================================== */

// R2 パブリックバケットのベースURL
// 例: https://pub-xxxxxxxx.r2.dev
export const R2_BASE_URL = import.meta.env.VITE_R2_BASE_URL || 'https://your-bucket.r2.dev'

// assetsのJSONマニフェストURL（R2に置く）
export const ASSETS_MANIFEST_URL = `${R2_BASE_URL}/assets.json`

// カテゴリ定義
export const CATEGORIES = [
  { id: 'se',     label: '効果音（SE）',  icon: '🎵', description: 'ドア、足音、環境音など' },
  { id: 'jingle', label: 'ジングル',      icon: '🎶', description: '短いメロディ・サウンドロゴ' },
  { id: 'bgm',    label: 'BGM',           icon: '🎼', description: '映像・ゲーム用バックグラウンド音楽' },
]

// よく使われるタグ（ホームの「人気のタグ」表示用）
export const POPULAR_TAGS = [
  'ドア', '足音', '自然', '環境音', '戦闘', '魔法', 'UI', 'ホラー', '和風', '未来',
  '雨', '水', '風', '爆発', '電子音', 'ゲーム', '日常',
]

// ダウンロードフォーマット
export const DOWNLOAD_FORMATS = ['MP3', 'WAV']

/* ==========================================
   サンプルデータ（R2マニフェスト接続前の開発用）
   実際の運用ではこのデータはR2のassets.jsonから取得する
   ========================================== */
export const SAMPLE_ASSETS = [
  {
    id: '001',
    title: 'ドアを開ける01',
    category: 'se',
    tags: ['ドア', '開閉', '室内'],
    duration: 2,
    description: '木製ドアをゆっくり開ける音',
    mp3_url: `${R2_BASE_URL}/sounds/door-open-01.mp3`,
    wav_url: `${R2_BASE_URL}/sounds/door-open-01.wav`,
    peaks: [0.1,0.3,0.8,0.9,0.7,0.5,0.4,0.3,0.2,0.2,0.3,0.4,0.3,0.2,0.1],
    uploadedAt: '2024-01-15',
  },
  {
    id: '002',
    title: '足音（木の床）02',
    category: 'se',
    tags: ['足音', '木', '歩行'],
    duration: 5,
    description: 'フローリングを歩く足音（複数歩）',
    mp3_url: `${R2_BASE_URL}/sounds/footstep-wood-02.mp3`,
    wav_url: `${R2_BASE_URL}/sounds/footstep-wood-02.wav`,
    peaks: [0.2,0.5,0.9,0.4,0.2,0.6,0.9,0.4,0.2,0.5,0.8,0.3,0.2,0.4,0.2],
    uploadedAt: '2024-01-16',
  },
  {
    id: '003',
    title: '水滴が落ちる',
    category: 'se',
    tags: ['水', '自然', '環境音'],
    duration: 1,
    description: 'シンプルな水滴の音',
    mp3_url: `${R2_BASE_URL}/sounds/water-drop-01.mp3`,
    wav_url: `${R2_BASE_URL}/sounds/water-drop-01.wav`,
    peaks: [0.0,0.1,0.9,0.8,0.5,0.3,0.2,0.1,0.1,0.1,0.1,0.1,0.0,0.0,0.0],
    uploadedAt: '2024-01-17',
  },
  {
    id: '004',
    title: '剣を振るう',
    category: 'se',
    tags: ['戦闘', '剣', 'ヒット'],
    duration: 3,
    description: '鋭い剣の素振りと空気音',
    mp3_url: `${R2_BASE_URL}/sounds/sword-swing-01.mp3`,
    wav_url: `${R2_BASE_URL}/sounds/sword-swing-01.wav`,
    peaks: [0.1,0.2,0.4,0.9,0.8,0.6,0.5,0.4,0.3,0.2,0.2,0.1,0.1,0.1,0.0],
    uploadedAt: '2024-01-18',
  },
  {
    id: '005',
    title: '魔法の発動',
    category: 'se',
    tags: ['魔法', 'ファンタジー'],
    duration: 4,
    description: 'キラキラした魔法のチャージ音',
    mp3_url: `${R2_BASE_URL}/sounds/magic-cast-01.mp3`,
    wav_url: `${R2_BASE_URL}/sounds/magic-cast-01.wav`,
    peaks: [0.1,0.2,0.3,0.4,0.5,0.7,0.9,0.9,0.8,0.7,0.6,0.5,0.4,0.3,0.1],
    uploadedAt: '2024-01-19',
  },
  {
    id: '006',
    title: '森の環境音（昼）',
    category: 'se',
    tags: ['自然', '森', '環境音'],
    duration: 60,
    description: '鳥のさえずりと風の音が混じる昼間の森',
    mp3_url: `${R2_BASE_URL}/sounds/forest-day-01.mp3`,
    wav_url: `${R2_BASE_URL}/sounds/forest-day-01.wav`,
    peaks: [0.3,0.4,0.5,0.4,0.6,0.5,0.4,0.5,0.6,0.4,0.3,0.4,0.5,0.4,0.3],
    uploadedAt: '2024-01-20',
  },
  {
    id: '007',
    title: '明るいジングル01',
    category: 'jingle',
    tags: ['明るい', 'ポップ', '短い'],
    duration: 5,
    description: '動画のイントロやサムネに合う明るいジングル',
    mp3_url: `${R2_BASE_URL}/sounds/jingle-bright-01.mp3`,
    wav_url: `${R2_BASE_URL}/sounds/jingle-bright-01.wav`,
    peaks: [0.2,0.4,0.6,0.8,0.9,0.8,0.7,0.8,0.9,0.8,0.6,0.5,0.4,0.3,0.2],
    uploadedAt: '2024-01-21',
  },
  {
    id: '008',
    title: 'チルBGM - 夕暮れ',
    category: 'bgm',
    tags: ['チル', 'Lo-Fi', '夕暮れ'],
    duration: 180,
    description: 'ゆったりとしたLo-Fi系BGM。配信・作業用に最適',
    mp3_url: `${R2_BASE_URL}/sounds/bgm-chill-sunset.mp3`,
    wav_url: `${R2_BASE_URL}/sounds/bgm-chill-sunset.wav`,
    peaks: [0.3,0.4,0.5,0.4,0.5,0.6,0.5,0.4,0.5,0.6,0.5,0.4,0.5,0.4,0.3],
    uploadedAt: '2024-01-22',
  },
]
