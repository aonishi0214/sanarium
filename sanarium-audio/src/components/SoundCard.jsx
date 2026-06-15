/* ==========================================
   SoundCard.jsx
   サウンド一覧の各カード
   波形表示 + ダウンロードボタン付き
   ========================================== */
import { useState } from 'react'
import WaveformPlayer from './WaveformPlayer'
import DownloadModal from './DownloadModal'

export default function SoundCard({ asset, isCurrentTrack, isPlaying, onPlay, onTagClick }) {
  const [showModal, setShowModal] = useState(false)
  const [liked, setLiked] = useState(false)

  return (
    <>
      <div
        style={{
          background: 'var(--color-surface)',
          border: `1px solid ${isCurrentTrack ? 'var(--color-primary)' : 'var(--color-border)'}`,
          borderRadius: 14,
          padding: '14px 16px',
          transition: 'border-color 0.2s, box-shadow 0.2s',
          boxShadow: isCurrentTrack ? '0 0 0 2px rgba(26,173,168,0.18)' : 'var(--shadow-sm)',
        }}
        onMouseEnter={e => !isCurrentTrack && (e.currentTarget.style.borderColor = 'var(--color-border-strong)')}
        onMouseLeave={e => !isCurrentTrack && (e.currentTarget.style.borderColor = 'var(--color-border)')}
      >
        {/* タイトル行 */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
          <span style={{ fontWeight: 700, fontSize: 14, color: 'var(--color-text)', lineHeight: 1.3 }}>
            {asset.title}
          </span>
          <button
            onClick={() => setLiked(l => !l)}
            style={{
              fontSize: 16,
              color: liked ? '#e05a5a' : 'var(--color-text-light)',
              cursor: 'pointer',
              padding: '2px 4px',
              lineHeight: 1,
            }}
            aria-label={liked ? 'お気に入りを解除' : 'お気に入りに追加'}
          >
            {liked ? '♥' : '♡'}
          </button>
        </div>

        {/* 波形プレイヤー */}
        <WaveformPlayer
          asset={asset}
          isCurrentTrack={isCurrentTrack}
          isPlaying={isPlaying}
          onPlay={onPlay}
        />

        {/* タグ + ダウンロード */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 10, gap: 8 }}>
          <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap', flex: 1, minWidth: 0 }}>
            {asset.tags?.slice(0, 3).map(tag => (
              <button
                key={tag}
                className="tag"
                onClick={() => onTagClick?.(tag)}
                style={{ cursor: 'pointer', background: 'none', border: 'none', padding: 0 }}
              >
                {tag}
              </button>
            ))}
          </div>
          <button
            onClick={() => setShowModal(true)}
            style={{
              width: 32,
              height: 32,
              borderRadius: 8,
              background: 'var(--color-primary-light)',
              border: 'none',
              color: 'var(--color-primary)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              flexShrink: 0,
              fontSize: 16,
              transition: 'background 0.15s',
            }}
            onMouseEnter={e => e.currentTarget.style.background = 'var(--color-primary)' || (e.currentTarget.style.color = '#fff')}
            onMouseLeave={e => { e.currentTarget.style.background = 'var(--color-primary-light)'; e.currentTarget.style.color = 'var(--color-primary)' }}
            aria-label="ダウンロード"
            title="ダウンロード"
          >
            ⬇
          </button>
        </div>
      </div>

      {/* ダウンロードモーダル */}
      {showModal && (
        <DownloadModal asset={asset} onClose={() => setShowModal(false)} />
      )}
    </>
  )
}
