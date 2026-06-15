/* ==========================================
   CategoryPage.jsx
   カテゴリ別一覧ページ
   ========================================== */
import { useParams, useNavigate } from 'react-router-dom'
import SoundCard from '../components/SoundCard'
import { CATEGORIES } from '../data/config'

export default function CategoryPage({ assets, loading, player }) {
  const { categoryId } = useParams()
  const navigate = useNavigate()

  const category = CATEGORIES.find(c => c.id === categoryId)
  const filtered = categoryId
    ? assets.filter(a => a.category === categoryId)
    : assets

  return (
    <div className="container" style={{ paddingTop: 36, paddingBottom: 80 }}>
      {/* カテゴリタブ */}
      <div style={{ display: 'flex', gap: 10, marginBottom: 32 }}>
        <button
          onClick={() => navigate('/category')}
          style={{
            padding: '10px 20px', borderRadius: 10, cursor: 'pointer',
            border: '1px solid var(--color-border)',
            background: !categoryId ? 'var(--color-primary)' : 'var(--color-surface)',
            color: !categoryId ? '#fff' : 'var(--color-text)',
            fontWeight: 600, fontSize: 14, transition: 'all 0.15s',
          }}
        >すべて</button>
        {CATEGORIES.map(cat => (
          <button
            key={cat.id}
            onClick={() => navigate(`/category/${cat.id}`)}
            style={{
              padding: '10px 20px', borderRadius: 10, cursor: 'pointer',
              border: '1px solid var(--color-border)',
              background: categoryId === cat.id ? 'var(--color-primary)' : 'var(--color-surface)',
              color: categoryId === cat.id ? '#fff' : 'var(--color-text)',
              fontWeight: 600, fontSize: 14, transition: 'all 0.15s',
              display: 'flex', alignItems: 'center', gap: 6,
            }}
          >
            <span>{cat.icon}</span>{cat.label}
          </button>
        ))}
      </div>

      {/* タイトル */}
      <div style={{ marginBottom: 24 }}>
        <h1 style={{ fontSize: 24, fontWeight: 800, color: 'var(--color-text)' }}>
          {category ? `${category.icon} ${category.label}` : '🎵 すべての素材'}
        </h1>
        {category && (
          <p style={{ fontSize: 14, color: 'var(--color-text-muted)', marginTop: 4 }}>{category.description}</p>
        )}
        <p style={{ fontSize: 13, color: 'var(--color-text-light)', marginTop: 4 }}>{filtered.length}件</p>
      </div>

      {loading ? (
        <div style={{ textAlign: 'center', padding: 60, color: 'var(--color-text-muted)' }}>読み込み中...</div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 14 }}>
          {filtered.map(asset => (
            <SoundCard
              key={asset.id}
              asset={asset}
              isCurrentTrack={player.currentTrack?.id === asset.id}
              isPlaying={player.isPlaying && player.currentTrack?.id === asset.id}
              onPlay={(a) => { player.playTrack(a); player.addToPlaylist(a) }}
              onTagClick={(tag) => navigate(`/search?tag=${encodeURIComponent(tag)}`)}
            />
          ))}
        </div>
      )}
    </div>
  )
}
