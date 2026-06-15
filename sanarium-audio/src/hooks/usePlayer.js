/* ==========================================
   usePlayer.js
   グローバル音楽プレイヤーの状態管理フック
   WaveSurferインスタンスをコンポーネント間で共有
   ========================================== */
import { useState, useRef, useCallback, useEffect } from 'react'

export function usePlayer() {
  const [currentTrack, setCurrentTrack] = useState(null)   // 現在再生中のアセット
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [volume, setVolumeState] = useState(1)
  const [playlist, setPlaylist] = useState([])
  const [playlistIndex, setPlaylistIndex] = useState(0)
  const [isLoading, setIsLoading] = useState(false)

  const audioRef = useRef(null)
  const wsInstances = useRef({}) // id -> WaveSurfer instance

  // AudioElementを使った基本再生（WaveSurferのfloatingプレイヤー用）
  useEffect(() => {
    const audio = new Audio()
    audio.volume = volume
    audioRef.current = audio

    audio.addEventListener('timeupdate', () => setCurrentTime(audio.currentTime))
    audio.addEventListener('durationchange', () => setDuration(audio.duration))
    audio.addEventListener('play', () => setIsPlaying(true))
    audio.addEventListener('pause', () => setIsPlaying(false))
    audio.addEventListener('ended', () => {
      setIsPlaying(false)
      setCurrentTime(0)
    })

    return () => {
      audio.pause()
      audio.src = ''
    }
  }, [])

  // 音量変更
  const setVolume = useCallback((v) => {
    setVolumeState(v)
    if (audioRef.current) audioRef.current.volume = v
  }, [])

  // トラック再生
  const playTrack = useCallback((asset) => {
    const audio = audioRef.current
    if (!audio) return

    setIsLoading(true)

    // 同じトラックなら一時停止/再開
    if (currentTrack?.id === asset.id) {
      if (isPlaying) {
        audio.pause()
      } else {
        audio.play().catch(console.error)
      }
      setIsLoading(false)
      return
    }

    // 新しいトラックをロード
    audio.src = asset.mp3_url
    setCurrentTrack(asset)
    setCurrentTime(0)
    setDuration(asset.duration || 0)

    audio.addEventListener('canplay', () => {
      setIsLoading(false)
      audio.play().catch(console.error)
    }, { once: true })

    audio.load()
  }, [currentTrack, isPlaying])

  // 一時停止
  const pause = useCallback(() => {
    audioRef.current?.pause()
  }, [])

  // 再生/一時停止 トグル
  const togglePlay = useCallback(() => {
    if (isPlaying) pause()
    else if (currentTrack) audioRef.current?.play().catch(console.error)
  }, [isPlaying, pause, currentTrack])

  // シーク
  const seek = useCallback((time) => {
    if (audioRef.current) {
      audioRef.current.currentTime = time
      setCurrentTime(time)
    }
  }, [])

  // プレイリストに追加
  const addToPlaylist = useCallback((asset) => {
    setPlaylist(prev => {
      if (prev.find(a => a.id === asset.id)) return prev
      return [...prev, asset]
    })
  }, [])

  // プレイリストから削除
  const removeFromPlaylist = useCallback((id) => {
    setPlaylist(prev => prev.filter(a => a.id !== id))
  }, [])

  // プレイリストをクリア
  const clearPlaylist = useCallback(() => {
    setPlaylist([])
    pause()
    setCurrentTrack(null)
  }, [pause])

  // 次の曲
  const nextTrack = useCallback(() => {
    if (playlist.length === 0) return
    const idx = playlist.findIndex(a => a.id === currentTrack?.id)
    const next = playlist[(idx + 1) % playlist.length]
    if (next) playTrack(next)
  }, [playlist, currentTrack, playTrack])

  // 前の曲
  const prevTrack = useCallback(() => {
    if (playlist.length === 0) return
    const idx = playlist.findIndex(a => a.id === currentTrack?.id)
    const prev = playlist[(idx - 1 + playlist.length) % playlist.length]
    if (prev) playTrack(prev)
  }, [playlist, currentTrack, playTrack])

  // WaveSurferインスタンスを登録
  const registerWs = useCallback((id, ws) => {
    wsInstances.current[id] = ws
  }, [])

  // WaveSurferインスタンスを取得
  const getWs = useCallback((id) => {
    return wsInstances.current[id]
  }, [])

  return {
    currentTrack,
    isPlaying,
    currentTime,
    duration,
    volume,
    playlist,
    isLoading,
    playTrack,
    pause,
    togglePlay,
    seek,
    setVolume,
    addToPlaylist,
    removeFromPlaylist,
    clearPlaylist,
    nextTrack,
    prevTrack,
    registerWs,
    getWs,
  }
}
