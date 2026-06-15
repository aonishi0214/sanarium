/* ==========================================
   HomePage.jsx
   トップページ
   ヒーロー + 人気タグ + 人気素材 + カテゴリ + 特徴
   画像のレイアウトを忠実に再現
   ========================================== */
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import SoundCard from '../components/SoundCard'
import { CATEGORIES, POPULAR_TAGS } from '../data/config'

export default function HomePage({ assets, loading, player }) {
  const [searchQ, setSearchQ] = useState('')
  const navigate = useNavigate()

  const popularAssets = assets.slice(0, 6)

  const handleSearch = (e) => {
    e.preventDefault()
    if (searchQ.trim()) navigate(`/search?q=${encodeURIComponent(searchQ.trim())}`)
  }

  return (
    <main>
      {/* ============ HERO ============ */}
      <section style={{
        background: 'linear-gradient(160deg, #e1f9f8 0%, #c8f0ee 40%, #d8eefc 100%)',
        position: 'relative', overflow: 'hidden', minHeight: 340,
      }}>
        {/* 水族館の魚たちSVG背景 */}
        <svg
          style={{ position: 'absolute', right: 0, top: 0, width: '55%', height: '100%', pointerEvents: 'none' }}
          viewBox="0 0 600 340" preserveAspectRatio="xMidYMid slice"
        >
          {/* 珊瑚 */}
          <ellipse cx="500" cy="320" rx="30" ry="50" fill="#f4c2c2" opacity="0.4"/>
          <ellipse cx="540" cy="310" rx="20" ry="40" fill="#f9dada" opacity="0.3"/>
          <ellipse cx="460" cy="325" rx="15" ry="30" fill="#c8e8f5" opacity="0.4"/>
          <ellipse cx="570" cy="320" rx="12" ry="28" fill="#c8f0ee" opacity="0.35"/>
          {/* 水草 */}
          <path d="M420 340 Q415 300 425 270 Q430 260 422 245" stroke="#7dd8c8" strokeWidth="2.5" fill="none" opacity="0.5"/>
          <path d="M425 270 Q435 260 430 248" stroke="#7dd8c8" strokeWidth="2" fill="none" opacity="0.4"/>
          <path d="M580 340 Q575 305 582 280" stroke="#9de4d8" strokeWidth="2" fill="none" opacity="0.4"/>
          {/* 魚群1 */}
          <g opacity="0.7">
            {[
              [200,80,1.0],[230,70,0.9],[215,95,0.85],[250,85,0.8],[195,105,0.75],
              [240,110,0.7],[265,75,0.65],[220,120,0.6],
            ].map(([x,y,s],i)=>(
              <g key={i} transform={`translate(${x},${y}) scale(${s})`}>
                <ellipse cx="0" cy="0" rx="12" ry="6" fill={i%2===0?'#7ecfcc':'#9adcd9'} opacity="0.8"/>
                <path d="M-12 0 L-18 -5 L-18 5 Z" fill={i%2===0?'#7ecfcc':'#9adcd9'} opacity="0.7"/>
                <circle cx="6" cy="-1" r="1.5" fill="#2a6060" opacity="0.6"/>
              </g>
            ))}
          </g>
          {/* 大きめの魚 */}
          <g transform="translate(350,140)" opacity="0.6">
            <ellipse cx="0" cy="0" rx="28" ry="13" fill="#f4a87c" opacity="0.75"/>
            <path d="M-28 0 L-40 -10 L-40 10 Z" fill="#f4a87c" opacity="0.65"/>
            <ellipse cx="10" cy="-3" rx="4" ry="4" fill="#fff" opacity="0.5"/>
            <circle cx="12" cy="-3" r="2" fill="#2a4040" opacity="0.7"/>
          </g>
          {/* 小さい魚群2 */}
          {[[130,160],[150,175],[125,185],[160,165],[140,190]].map(([x,y],i)=>(
            <g key={i} transform={`translate(${x},${y})`} opacity="0.5">
              <ellipse cx="0" cy="0" rx="8" ry="4" fill="#b8e8e5"/>
              <path d="M-8 0 L-13 -3 L-13 3 Z" fill="#b8e8e5"/>
            </g>
          ))}
          {/* 泡 */}
          {[[320,200,4],[340,160,3],[380,220,5],[310,240,3.5],[360,180,2.5]].map(([x,y,r],i)=>(
            <circle key={i} cx={x} cy={y} r={r} fill="none" stroke="#9de4d8" strokeWidth="1" opacity="0.4"/>
          ))}
        </svg>

        {/* ヒーローコンテンツ */}
        <div className="container" style={{ position: 'relative', zIndex: 1, paddingTop: 48, paddingBottom: 48 }}>
          <div style={{ maxWidth: 560 }}>
            <h1 style={{ fontSize: 42, fontWeight: 800, color: '#1a3a3a', lineHeight: 1.2, marginBottom: 16, letterSpacing: '-0.02em' }}>
              すべての創作に、<br />最高の音を。
            </h1>
            <p style={{ fontSize: 15, color: '#4a7070', marginBottom: 28, lineHeight: 1.7 }}>
              Sanarium Audio（サナリウム・オーディオ）は、プロ・アマ問わず<br />
              誰でも使える無料の音素材サイトです。
            </p>

            {/* 検索バー */}
            <form onSubmit={handleSearch} style={{ display: 'flex', gap: 0, marginBottom: 24, maxWidth: 460 }}>
              <input
                value={searchQ}
                onChange={e => setSearchQ(e.target.value)}
                placeholder="キーワードで検索（例：ドア、足音、自然…）"
                style={{
                  flex: 1, padding: '14px 20px',
                  border: 'none', borderRadius: '12px 0 0 12px',
                  fontSize: 14, outline: 'none',
                  background: '#fff',
                  color: '#1a3a3a',
                  boxShadow: '0 2px 12px rgba(26,173,168,0.1)',
                }}
              />
              <button
                type="submit"
                style={{
                  padding: '14px 20px', background: '#1aada8', color: '#fff',
                  border: 'none', borderRadius: '0 12px 12px 0',
                  fontSize: 18, cursor: 'pointer',
                  transition: 'background 0.2s',
                }}
                onMouseEnter={e => e.currentTarget.style.background = '#0f8a86'}
                onMouseLeave={e => e.currentTarget.style.background = '#1aada8'}
              >🔍</button>
            </form>

            {/* 人気のタグ */}
            <div>
              <span style={{ fontSize: 13, color: '#5a8080', marginRight: 10 }}>人気のタグ</span>
              <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginTop: 8 }}>
                {POPULAR_TAGS.slice(0, 9).map(tag => (
                  <button
                    key={tag}
                    className="tag"
                    onClick={() => navigate(`/search?tag=${encodeURIComponent(tag)}`)}
                    style={{ cursor: 'pointer', border: 'none', background: 'rgba(255,255,255,0.8)', color: '#1aada8' }}
                  >{tag}</button>
                ))}
              </div>
            </div>
          </div>

          {/* 右上インフォカード */}
          <div style={{
            position: 'absolute', top: 32, right: 24,
            background: '#fff', borderRadius: 16,
            padding: '16px 20px', boxShadow: '0 4px 24px rgba(26,173,168,0.15)',
            minWidth: 200,
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
              <span style={{ fontSize: 24 }}>🎧</span>
              <div>
                <p style={{ fontWeight: 700, fontSize: 13, color: '#1a3a3a', lineHeight: 1.2 }}>高音質の音素材を</p>
                <p style={{ fontWeight: 700, fontSize: 13, color: '#1aada8', lineHeight: 1.2 }}>無料でダウンロード</p>
              </div>
            </div>
            {['WAV / MP3 両対応', '商用利用OK', 'クレジット表記不要'].map(item => (
              <div key={item} style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 6 }}>
                <span style={{ color: '#1aada8', fontSize: 14, fontWeight: 700 }}>✓</span>
                <span style={{ fontSize: 13, color: '#3a6060' }}>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="container" style={{ paddingTop: 48, paddingBottom: 80 }}>
        {/* ============ 人気の音素材 ============ */}
        <section style={{ marginBottom: 56 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
            <h2 style={{ fontSize: 20, fontWeight: 800, color: 'var(--color-text)', display: 'flex', alignItems: 'center', gap: 8 }}>
              <span style={{ fontSize: 22 }}>📊</span> 人気の音素材
            </h2>
            <Link
              to="/search"
              style={{ fontSize: 13, color: 'var(--color-primary)', fontWeight: 500 }}
            >すべて見る &rsaquo;</Link>
          </div>

          {loading ? (
            <div style={{ textAlign: 'center', padding: 40, color: 'var(--color-text-muted)' }}>読み込み中...</div>
          ) : (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 14 }}>
              {popularAssets.map(asset => (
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
        </section>

        {/* ============ カテゴリから探す ============ */}
        <section style={{ marginBottom: 56 }}>
          <h2 style={{ fontSize: 20, fontWeight: 800, color: 'var(--color-text)', marginBottom: 20, display: 'flex', alignItems: 'center', gap: 8 }}>
            <span style={{ fontSize: 22 }}>📁</span> カテゴリから探す
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 14 }}>
            {CATEGORIES.map(cat => {
              const count = assets.filter(a => a.category === cat.id).length
              return (
                <Link
                  key={cat.id} to={`/category/${cat.id}`}
                  style={{
                    display: 'flex', alignItems: 'center', gap: 14,
                    background: 'var(--color-surface)',
                    border: '1px solid var(--color-border)',
                    borderRadius: 14, padding: '16px 20px',
                    transition: 'border-color 0.2s, box-shadow 0.2s',
                    textDecoration: 'none',
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.style.borderColor = 'var(--color-primary)'
                    e.currentTarget.style.boxShadow = '0 4px 16px rgba(26,173,168,0.12)'
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.borderColor = 'var(--color-border)'
                    e.currentTarget.style.boxShadow = 'none'
                  }}
                >
                  <div style={{
                    width: 44, height: 44, borderRadius: 12,
                    background: 'var(--color-primary-light)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: 22, flexShrink: 0,
                  }}>{cat.icon}</div>
                  <div>
                    <p style={{ fontWeight: 700, fontSize: 15, color: 'var(--color-text)' }}>{cat.label}</p>
                    <p style={{ fontSize: 13, color: 'var(--color-text-muted)' }}>
                      {count > 0 ? `${count}点` : cat.description}
                    </p>
                  </div>
                  <span style={{ marginLeft: 'auto', color: 'var(--color-text-light)', fontSize: 18 }}>›</span>
                </Link>
              )
            })}
          </div>
        </section>

        {/* ============ 特徴 ============ */}
        <section>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 14 }}>
            {[
              { icon: '🛡', title: '商用利用OK', desc: 'クレジット表記不要で使えます' },
              { icon: '🎵', title: '高音質ファイル', desc: 'WAV / MP3 両対応' },
              { icon: '🚀', title: '登録不要', desc: 'すぐにダウンロード可能' },
              { icon: '✅', title: '安心の利用規約', desc: '明確なルールで安心利用可能' },
            ].map(f => (
              <div key={f.title} style={{
                background: 'var(--color-surface)',
                border: '1px solid var(--color-border)',
                borderRadius: 14, padding: '20px 18px',
              }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{f.icon}</div>
                <p style={{ fontWeight: 700, fontSize: 14, color: 'var(--color-text)', marginBottom: 4 }}>{f.title}</p>
                <p style={{ fontSize: 13, color: 'var(--color-text-muted)' }}>{f.desc}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  )
}
