/* ==========================================
   FloatingPlayer.jsx
   画像右下のフローティングプレイヤー再現
   現在再生中のトラック・波形・プレイリスト表示
   ========================================== */
import { useState, useRef, useEffect } from 'react'

export default function FloatingPlayer({
  currentTrack, isPlaying, currentTime, duration,
  volume, playlist, onToggle, onSeek, onVolume,
  onNext, onPrev, onClear, onRemove,
}) {
  const [minimized, setMinimized] = useState(false)
  const progressRef = useRef(null)

  const fmt = (s) => {
    if (!s || isNaN(s)) return '0:00'
    const m = Math.floor(s / 60)
    const sec = Math.floor(s % 60)
    return `${m}:${sec.toString().padStart(2, '0')}`
  }

  const pct = duration > 0 ? (currentTime / duration) * 100 : 0

  const handleProgressClick = (e) => {
    if (!progressRef.current) return
    const rect = progressRef.current.getBoundingClientRect()
    const ratio = (e.clientX - rect.left) / rect.width
    onSeek(ratio * duration)
  }

  if (!currentTrack && playlist.length === 0) return null

  return (
    <div style={{
      position: 'fixed', bottom: 24, right: 24, zIndex: 1000,
      width: minimized ? 56 : 320,
      background: 'var(--color-surface)',
      borderRadius: 20,
      boxShadow: '0 8px 40px rgba(0,40,40,0.22)',
      border: '1px solid var(--color-border)',
      overflow: 'hidden',
      transition: 'width 0.3s cubic-bezier(.4,0,.2,1)',
    }}>
      {minimized ? (
        /* 最小化状態 */
        <button
          onClick={() => setMinimized(false)}
          style={{
            width: 56, height: 56, borderRadius: 20, background: 'var(--color-primary)',
            color: '#fff', fontSize: 22, display: 'flex', alignItems: 'center',
            justifyContent: 'center', cursor: 'pointer', border: 'none', width: '100%',
          }}
          aria-label="プレイヤーを開く"
        >🎵</button>
      ) : (
        <div style={{ padding: '16px 16px 12px' }}>
          {/* ヘッダ */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
            <span style={{ fontWeight: 700, fontSize: 14, color: 'var(--color-text)' }}>プレイヤー</span>
            <button onClick={() => setMinimized(true)} style={{ color: 'var(--color-text-muted)', cursor: 'pointer', fontSize: 16 }}>✕</button>
          </div>

          {currentTrack && (<>
            {/* トラック情報 */}
            <div style={{ display: 'flex', gap: 10, alignItems: 'center', marginBottom: 12 }}>
              <div style={{
                width: 44, height: 44, borderRadius: 10, flexShrink: 0,
                background: 'linear-gradient(135deg,#5dd0cb,#1aada8)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 20,
              }}>🎵</div>
              <div style={{ minWidth: 0 }}>
                <p style={{ fontWeight: 700, fontSize: 13, color: 'var(--color-text)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                  {currentTrack.title}
                </p>
                <div style={{ display: 'flex', gap: 4, marginTop: 3, flexWrap: 'wrap' }}>
                  {currentTrack.tags?.slice(0, 3).map(t => (
                    <span key={t} style={{
                      fontSize: 10, padding: '1px 6px', borderRadius: 99,
                      background: 'var(--color-primary-light)', color: 'var(--color-primary-dark)',
                    }}>{t}</span>
                  ))}
                </div>
              </div>
            </div>

            {/* 波形風プログレスバー */}
            <div style={{ marginBottom: 6, position: 'relative' }}>
              {/* ミニ波形 */}
              <div style={{ display: 'flex', gap: 1.5, alignItems: 'center', height: 28, marginBottom: 6 }}>
                {(currentTrack.peaks || Array(30).fill(0.5)).slice(0, 30).map((p, i) => {
                  const barPct = (i / 30) * 100
                  const active = barPct <= pct
                  return (
                    <div key={i} style={{
                      flex: 1, borderRadius: 2,
                      height: `${Math.max(20, p * 100)}%`,
                      background: active ? 'var(--color-primary)' : 'var(--color-border-strong)',
                      transition: 'background 0.1s',
                    }} />
                  )
                })}
              </div>
              {/* クリッカブルシークバー */}
              <div
                ref={progressRef}
                onClick={handleProgressClick}
                style={{ height: 4, background: 'var(--color-border)', borderRadius: 2, cursor: 'pointer', position: 'relative' }}
              >
                <div style={{
                  position: 'absolute', left: 0, top: 0, height: '100%',
                  width: `${pct}%`, background: 'var(--color-primary)', borderRadius: 2,
                  transition: 'width 0.2s linear',
                }} />
                <div style={{
                  position: 'absolute', top: '50%', transform: 'translateY(-50%)',
                  left: `${pct}%`, marginLeft: -6,
                  width: 12, height: 12, borderRadius: '50%',
                  background: 'var(--color-primary)', border: '2px solid var(--color-surface)',
                  boxShadow: '0 1px 4px rgba(0,0,0,0.2)',
                }} />
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 4, fontSize: 11, color: 'var(--color-text-light)' }}>
                <span>{fmt(currentTime)}</span>
                <span>{fmt(duration || currentTrack.duration)}</span>
              </div>
            </div>

            {/* コントロール */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 16, marginBottom: 12 }}>
              {/* シャッフル */}
              <button style={{ color: 'var(--color-text-light)', fontSize: 16, cursor: 'pointer' }} title="シャッフル">⇄</button>
              {/* 前へ */}
              <button onClick={onPrev} style={{ color: 'var(--color-text-muted)', fontSize: 18, cursor: 'pointer' }} title="前の曲">⏮</button>
              {/* 再生/停止 */}
              <button
                onClick={onToggle}
                style={{
                  width: 44, height: 44, borderRadius: '50%',
                  background: 'var(--color-primary)', border: 'none', color: '#fff',
                  fontSize: 18, display: 'flex', alignItems: 'center', justifyContent: 'center',
                  cursor: 'pointer', transition: 'transform 0.1s',
                }}
                onMouseDown={e => e.currentTarget.style.transform = 'scale(0.93)'}
                onMouseUp={e => e.currentTarget.style.transform = 'scale(1)'}
              >
                {isPlaying ? '⏸' : '▶'}
              </button>
              {/* 次へ */}
              <button onClick={onNext} style={{ color: 'var(--color-text-muted)', fontSize: 18, cursor: 'pointer' }} title="次の曲">⏭</button>
              {/* リピート */}
              <button style={{ color: 'var(--color-text-light)', fontSize: 16, cursor: 'pointer' }} title="リピート">↻</button>
            </div>

            {/* 音量 */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 14 }}>
              <span style={{ fontSize: 14, color: 'var(--color-text-light)' }}>🔈</span>
              <input
                type="range" min="0" max="1" step="0.01" value={volume}
                onChange={e => onVolume(parseFloat(e.target.value))}
                style={{ flex: 1, accentColor: 'var(--color-primary)', height: 3 }}
              />
              <span style={{ fontSize: 14, color: 'var(--color-text-light)' }}>🔊</span>
            </div>
          </>)}

          {/* プレイリスト */}
          {playlist.length > 0 && (
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                <span style={{ fontSize: 13, fontWeight: 700, color: 'var(--color-text)' }}>
                  再生リスト（{playlist.length}）
                </span>
                <button
                  onClick={onClear}
                  style={{ fontSize: 12, color: 'var(--color-primary)', cursor: 'pointer' }}
                >すべてクリア</button>
              </div>
              <div style={{ maxHeight: 160, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: 4 }}>
                {playlist.map((item, i) => (
                  <div key={item.id} style={{
                    display: 'flex', alignItems: 'center', gap: 8, padding: '6px 8px',
                    borderRadius: 8,
                    background: item.id === currentTrack?.id ? 'var(--color-primary-light)' : 'transparent',
                  }}>
                    <span style={{ fontSize: 13, color: 'var(--color-primary)', width: 16 }}>
                      {item.id === currentTrack?.id ? '🔊' : '≡'}
                    </span>
                    <span style={{
                      flex: 1, fontSize: 13, color: 'var(--color-text)',
                      overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
                    }}>{item.title}</span>
                    <span style={{ fontSize: 12, color: 'var(--color-text-light)', flexShrink: 0 }}>
                      {fmt(item.duration)}
                    </span>
                    <button
                      onClick={() => onRemove(item.id)}
                      style={{ fontSize: 12, color: 'var(--color-text-light)', cursor: 'pointer' }}
                    >···</button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
