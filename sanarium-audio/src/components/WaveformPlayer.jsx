/* ==========================================
   WaveformPlayer.jsx
   各サウンドカードに表示する波形プレイヤー
   WaveSurfer.jsを使用して波形を描画
   ========================================== */
import { useEffect, useRef, useState } from 'react'
import WaveSurfer from 'wavesurfer.js'

export default function WaveformPlayer({ asset, isCurrentTrack, isPlaying, onPlay }) {
  const containerRef = useRef(null)
  const wsRef = useRef(null)
  const [ready, setReady] = useState(false)
  const [localTime, setLocalTime] = useState(0)

  // WaveSurferを初期化
  useEffect(() => {
    if (!containerRef.current) return

    const ws = WaveSurfer.create({
      container: containerRef.current,
      waveColor: '#a8dbd8',
      progressColor: '#1aada8',
      cursorColor: '#1aada8',
      cursorWidth: 2,
      height: 36,
      barWidth: 2,
      barGap: 1,
      barRadius: 2,
      normalize: true,
      interact: false, // カードのクリックと競合しないようfalse
      peaks: asset.peaks ? [asset.peaks] : undefined,
      duration: asset.duration,
      backend: 'WebAudio',
    })

    ws.on('ready', () => setReady(true))
    ws.on('timeupdate', (t) => setLocalTime(t))

    wsRef.current = ws

    // peaksがある場合はURLなしで波形だけ表示
    if (asset.peaks) {
      // peaksデータで波形を描画（音声ロードなし）
      ws.load(null, [asset.peaks], asset.duration)
    } else if (asset.mp3_url && !asset.mp3_url.includes('your-bucket')) {
      // URLが本物ならロード
      ws.load(asset.mp3_url, undefined, asset.duration)
    }

    return () => {
      ws.destroy()
    }
  }, [asset.id])

  // 再生状態の同期（フローティングプレイヤーと連動）
  useEffect(() => {
    if (!wsRef.current || !isCurrentTrack) return
    // 波形のプログレスを更新する処理はFloatingPlayerが担う
  }, [isPlaying, isCurrentTrack])

  const formatTime = (s) => {
    const m = Math.floor(s / 60)
    const sec = Math.floor(s % 60)
    return `${m}:${sec.toString().padStart(2, '0')}`
  }

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
      {/* 再生ボタン */}
      <button
        onClick={(e) => { e.stopPropagation(); onPlay(asset) }}
        style={{
          width: 36,
          height: 36,
          borderRadius: '50%',
          background: isCurrentTrack && isPlaying ? '#1aada8' : '#1aada8',
          border: 'none',
          color: '#fff',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexShrink: 0,
          cursor: 'pointer',
          transition: 'transform 0.1s, background 0.2s',
        }}
        onMouseDown={e => e.currentTarget.style.transform = 'scale(0.93)'}
        onMouseUp={e => e.currentTarget.style.transform = 'scale(1)'}
        aria-label={isCurrentTrack && isPlaying ? '一時停止' : '再生'}
      >
        {isCurrentTrack && isPlaying ? (
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <rect x="2" y="1" width="4" height="12" rx="1" fill="white"/>
            <rect x="8" y="1" width="4" height="12" rx="1" fill="white"/>
          </svg>
        ) : (
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <path d="M3 1.5L12 7L3 12.5V1.5Z" fill="white"/>
          </svg>
        )}
      </button>

      {/* 波形 */}
      <div
        ref={containerRef}
        style={{
          flex: 1,
          minWidth: 0,
          opacity: ready ? 1 : 0.5,
          transition: 'opacity 0.3s',
        }}
      />

      {/* 時間 */}
      <span style={{ fontSize: 12, color: 'var(--color-text-light)', flexShrink: 0 }}>
        {formatTime(asset.duration || 0)}
      </span>
    </div>
  )
}
