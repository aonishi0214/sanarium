/* ==========================================
   DownloadModal.jsx
   MP3 / WAV を選んでダウンロードするモーダル
   ========================================== */
import { useEffect } from 'react'

export default function DownloadModal({ asset, onClose }) {
  // ESCキーで閉じる
  useEffect(() => {
    const handler = (e) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [onClose])

  // 背景スクロールをロック
  useEffect(() => {
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = '' }
  }, [])

  const handleDownload = (format) => {
    const url = format === 'MP3' ? asset.mp3_url : asset.wav_url
    const a = document.createElement('a')
    a.href = url
    a.download = `${asset.title}.${format.toLowerCase()}`
    a.click()
  }

  return (
    <div
      style={{
        position: 'fixed', inset: 0,
        background: 'rgba(10,30,30,0.55)',
        backdropFilter: 'blur(4px)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        zIndex: 9999, padding: 24,
      }}
      onClick={onClose}
    >
      <div
        style={{
          background: 'var(--color-surface)',
          borderRadius: 20,
          padding: '28px 32px',
          width: '100%',
          maxWidth: 400,
          boxShadow: '0 20px 60px rgba(0,0,0,0.25)',
        }}
        onClick={e => e.stopPropagation()}
      >
        {/* ヘッダ */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 20 }}>
          <div>
            <p style={{ fontSize: 12, color: 'var(--color-text-muted)', marginBottom: 4 }}>ダウンロード</p>
            <h2 style={{ fontSize: 18, fontWeight: 700, color: 'var(--color-text)' }}>{asset.title}</h2>
          </div>
          <button
            onClick={onClose}
            style={{ fontSize: 20, color: 'var(--color-text-muted)', lineHeight: 1, padding: 4, cursor: 'pointer' }}
            aria-label="閉じる"
          >✕</button>
        </div>

        {/* フォーマット情報 */}
        <div style={{
          background: 'var(--color-primary-light)',
          borderRadius: 12,
          padding: '12px 16px',
          marginBottom: 20,
          fontSize: 13,
          color: 'var(--color-primary-dark)',
        }}>
          <p>✅ 商用利用OK　✅ クレジット表記不要</p>
        </div>

        {/* ダウンロードボタン */}
        <div style={{ display: 'flex', gap: 12 }}>
          <button
            onClick={() => handleDownload('MP3')}
            style={{
              flex: 1,
              padding: '14px 0',
              borderRadius: 12,
              background: 'var(--color-primary)',
              color: '#fff',
              fontWeight: 700,
              fontSize: 15,
              cursor: 'pointer',
              border: 'none',
              transition: 'background 0.2s',
            }}
            onMouseEnter={e => e.currentTarget.style.background = 'var(--color-primary-dark)'}
            onMouseLeave={e => e.currentTarget.style.background = 'var(--color-primary)'}
          >
            ⬇ MP3
            <div style={{ fontSize: 11, fontWeight: 400, opacity: 0.85, marginTop: 2 }}>汎用（小サイズ）</div>
          </button>

          <button
            onClick={() => handleDownload('WAV')}
            style={{
              flex: 1,
              padding: '14px 0',
              borderRadius: 12,
              background: 'var(--color-surface)',
              color: 'var(--color-primary)',
              fontWeight: 700,
              fontSize: 15,
              cursor: 'pointer',
              border: '2px solid var(--color-primary)',
              transition: 'background 0.2s',
            }}
            onMouseEnter={e => e.currentTarget.style.background = 'var(--color-primary-light)'}
            onMouseLeave={e => e.currentTarget.style.background = 'var(--color-surface)'}
          >
            ⬇ WAV
            <div style={{ fontSize: 11, fontWeight: 400, opacity: 0.85, marginTop: 2 }}>高品質（大サイズ）</div>
          </button>
        </div>

        {/* タグ */}
        {asset.tags && (
          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginTop: 20 }}>
            {asset.tags.map(tag => (
              <span key={tag} className="tag">{tag}</span>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
