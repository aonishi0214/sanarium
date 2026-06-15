/* ==========================================
   SearchPage.jsx
   検索結果ページ
   キーワード検索 + タグフィルター + カテゴリフィルター
   ========================================== */
import { useState, useEffect, useMemo } from 'react'
import { useSearchParams, useNavigate } from 'react-router-dom'
import SoundCard from '../components/SoundCard'
import { CATEGORIES, POPULAR_TAGS } from '../data/config'

export default function SearchPage({ assets, loading, player }) {
  const [searchParams, setSearchParams] = useSearchParams()
  const navigate = useNavigate()

  const q = searchParams.get('q') || ''
  const tag = searchParams.get('tag') || ''
  const cat = searchParams.get('cat') || 'all'

  const [inputQ, setInputQ] = useState(q)
  const [activeTag, setActiveTag] = useState(tag)
  const [activeCat, setActiveCat] = useState(cat)
  const [sortBy, setSortBy] = useState('newest')

  useEffect(() => { setInputQ(q) }, [q])
  useEffect(() => { setActiveTag(tag) }, [tag])

  const filtered = useMemo(() => {
    let result = [...assets]
    if (inputQ) {
      const lq = inputQ.toLowerCase()
      result = result.filter(a =>
        a.title?.toLowerCase().includes(lq) ||
        a.description?.toLowerCase().includes(lq) ||
        a.tags?.some(t => t.toLowerCase().includes(lq))
      )
    }
    if (activeTag) {
      result = result.filter(a => a.tags?.includes(activeTag))
    }
    if (activeCat && activeCat !== 'all') {
      result = result.filter(a => a.category === activeCat)
    }
    if (sortBy === 'shortest') result.sort((a, b) => a.duration - b.duration)
    else if (sortBy === 'longest') result.sort((a, b) => b.duration - a.duration)
    return result
  }, [assets, inputQ, activeTag, activeCat, sortBy])

  const handleSearch = (e) => {
    e.preventDefault()
    const params = {}
    if (inputQ) params.q = inputQ
    if (activeTag) params.tag = activeTag
    if (activeCat !== 'all') params.cat = activeCat
    setSearchParams(params)
  }

  const selectTag = (t) => {
    const next = activeTag === t ? '' : t
    setActiveTag(next)
    const params = {}
    if (inputQ) params.q = inputQ
    if (next) params.tag = next
    if (activeCat !== 'all') params.cat = activeCat
    setSearchParams(params)
  }

  return (
    <div className="container" style={{ paddingTop: 36, paddingBottom: 80 }}>
      {/* 検索バー */}
      <form onSubmit={handleSearch} style={{ display: 'flex', gap: 0, marginBottom: 28, maxWidth: 560 }}>
        <input
          value={inputQ}
          onChange={e => setInputQ(e.target.value)}
          placeholder="キーワードで検索…"
          style={{
            flex: 1, padding: '13px 18px',
            border: '1px solid var(--color-border)', borderRadius: '12px 0 0 12px',
            fontSize: 14, outline: 'none', background: 'var(--color-surface)', color: 'var(--color-text)',
          }}
          onFocus={e => e.target.style.borderColor = 'var(--color-primary)'}
          onBlur={e => e.target.style.borderColor = 'var(--color-border)'}
        />
        <button type="submit" style={{
          padding: '13px 20px', background: 'var(--color-primary)', color: '#fff',
          border: 'none', borderRadius: '0 12px 12px 0', cursor: 'pointer', fontSize: 16,
        }}>🔍</button>
      </form>

      <div style={{ display: 'flex', gap: 24 }}>
        {/* ============ サイドバー ============ */}
        <aside style={{ width: 220, flexShrink: 0 }}>
          {/* カテゴリ */}
          <div style={{ marginBottom: 24 }}>
            <p style={{ fontSize: 13, fontWeight: 700, color: 'var(--color-text-muted)', marginBottom: 10, textTransform: 'uppercase', letterSpacing: '0.05em' }}>カテゴリ</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
              {[{ id: 'all', label: 'すべて', icon: '🎵' }, ...CATEGORIES].map(c => (
                <button
                  key={c.id}
                  onClick={() => setActiveCat(c.id)}
                  style={{
                    display: 'flex', alignItems: 'center', gap: 8, padding: '8px 12px',
                    borderRadius: 10, border: 'none', cursor: 'pointer', textAlign: 'left',
                    background: activeCat === c.id ? 'var(--color-primary-light)' : 'transparent',
                    color: activeCat === c.id ? 'var(--color-primary)' : 'var(--color-text)',
                    fontWeight: activeCat === c.id ? 700 : 400, fontSize: 14,
                    transition: 'background 0.15s',
                  }}
                >
                  <span>{c.icon || '🎵'}</span>
                  {c.label}
                  <span style={{ marginLeft: 'auto', fontSize: 12, color: 'var(--color-text-light)' }}>
                    {c.id === 'all' ? assets.length : assets.filter(a => a.category === c.id).length}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* タグ */}
          <div>
            <p style={{ fontSize: 13, fontWeight: 700, color: 'var(--color-text-muted)', marginBottom: 10, textTransform: 'uppercase', letterSpacing: '0.05em' }}>タグ</p>
            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
              {POPULAR_TAGS.map(t => (
                <button
                  key={t}
                  className={`tag ${activeTag === t ? 'active' : ''}`}
                  onClick={() => selectTag(t)}
                  style={{ cursor: 'pointer', border: 'none' }}
                >{t}</button>
              ))}
            </div>
          </div>
        </aside>

        {/* ============ 検索結果 ============ */}
        <div style={{ flex: 1, minWidth: 0 }}>
          {/* 件数 + ソート */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
            <p style={{ fontSize: 14, color: 'var(--color-text-muted)' }}>
              {loading ? '読み込み中…' : `${filtered.length}件`}
              {activeTag && <span style={{ marginLeft: 8 }}><span className="tag active">{activeTag}</span></span>}
            </p>
            <select
              value={sortBy}
              onChange={e => setSortBy(e.target.value)}
              style={{
                padding: '6px 12px', border: '1px solid var(--color-border)',
                borderRadius: 8, fontSize: 13, background: 'var(--color-surface)',
                color: 'var(--color-text)', cursor: 'pointer', outline: 'none',
              }}
            >
              <option value="newest">新しい順</option>
              <option value="shortest">短い順</option>
              <option value="longest">長い順</option>
            </select>
          </div>

          {loading ? (
            <div style={{ textAlign: 'center', padding: 60, color: 'var(--color-text-muted)' }}>読み込み中...</div>
          ) : filtered.length === 0 ? (
            <div style={{ textAlign: 'center', padding: 60, color: 'var(--color-text-muted)' }}>
              <div style={{ fontSize: 40, marginBottom: 16 }}>🔍</div>
              <p style={{ fontWeight: 700, marginBottom: 8 }}>該当する素材が見つかりませんでした</p>
              <p style={{ fontSize: 13 }}>検索キーワードやフィルターを変えてみてください</p>
            </div>
          ) : (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 14 }}>
              {filtered.map(asset => (
                <SoundCard
                  key={asset.id}
                  asset={asset}
                  isCurrentTrack={player.currentTrack?.id === asset.id}
                  isPlaying={player.isPlaying && player.currentTrack?.id === asset.id}
                  onPlay={(a) => { player.playTrack(a); player.addToPlaylist(a) }}
                  onTagClick={selectTag}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
