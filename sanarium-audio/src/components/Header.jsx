/* ==========================================
   Header.jsx
   Sonarium Audio ナビゲーションヘッダー
   画像のデザインに忠実に再現
   ========================================== */
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

export default function Header({ onSearch }) {
  const [q, setQ] = useState('')
  const [dark, setDark] = useState(false)
  const navigate = useNavigate()

  const handleSearch = (e) => {
    e.preventDefault()
    if (q.trim()) {
      navigate(`/search?q=${encodeURIComponent(q.trim())}`)
      onSearch?.(q.trim())
    }
  }

  return (
    <header style={{
      background: 'var(--color-surface)',
      borderBottom: '1px solid var(--color-border)',
      position: 'sticky', top: 0, zIndex: 100,
    }}>
      <div className="container" style={{ display: 'flex', alignItems: 'center', height: 64, gap: 32 }}>
        {/* ロゴ */}
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: 10, flexShrink: 0 }}>
          <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
            <circle cx="18" cy="18" r="18" fill="#e1f5f4"/>
            <path d="M8 20 Q13 12 18 18 Q23 24 28 16" stroke="#1aada8" strokeWidth="2.5" strokeLinecap="round" fill="none"/>
            <circle cx="10" cy="18" r="2" fill="#1aada8" opacity="0.5"/>
            <circle cx="26" cy="18" r="1.5" fill="#5dd0cb" opacity="0.6"/>
            <circle cx="18" cy="14" r="1" fill="#1aada8" opacity="0.4"/>
          </svg>
          <div>
            <div style={{ fontWeight: 800, fontSize: 18, color: 'var(--color-text)', lineHeight: 1.1, letterSpacing: '-0.02em' }}>
              Sanarium Audio
            </div>
            <div style={{ fontSize: 10, color: 'var(--color-text-muted)', lineHeight: 1 }}>
              音の水族館 - 無料音素材サイト -
            </div>
          </div>
        </Link>

        {/* ナビ */}
        <nav style={{ display: 'flex', gap: 28, marginLeft: 8 }}>
          {[
            { label: '検索', to: '/search' },
            { label: 'カテゴリ', to: '/category' },
            { label: 'タグ', to: '/tags' },
            { label: '利用規約', to: '/terms' },
            { label: 'お問い合わせ', to: '/contact' },
          ].map(({ label, to }) => (
            <Link
              key={to} to={to}
              style={{
                fontSize: 14, fontWeight: 500, color: 'var(--color-text-muted)',
                transition: 'color 0.15s', whiteSpace: 'nowrap',
              }}
              onMouseEnter={e => e.currentTarget.style.color = 'var(--color-primary)'}
              onMouseLeave={e => e.currentTarget.style.color = 'var(--color-text-muted)'}
            >{label}</Link>
          ))}
        </nav>

        {/* 検索バー */}
        <form onSubmit={handleSearch} style={{ flex: 1, display: 'flex', alignItems: 'center' }}>
          <div style={{ position: 'relative', width: '100%', maxWidth: 260 }}>
            <input
              value={q}
              onChange={e => setQ(e.target.value)}
              placeholder="キーワードで検索"
              style={{
                width: '100%', padding: '8px 40px 8px 14px',
                border: '1px solid var(--color-border)',
                borderRadius: 99, fontSize: 13, outline: 'none',
                background: 'var(--color-surface-alt)',
                color: 'var(--color-text)',
                transition: 'border-color 0.2s',
              }}
              onFocus={e => e.target.style.borderColor = 'var(--color-primary)'}
              onBlur={e => e.target.style.borderColor = 'var(--color-border)'}
            />
            <button type="submit" style={{
              position: 'absolute', right: 8, top: '50%', transform: 'translateY(-50%)',
              background: 'none', color: 'var(--color-text-muted)', fontSize: 16, cursor: 'pointer',
            }}>🔍</button>
          </div>
        </form>

        {/* ダークモードトグル */}
        <button
          onClick={() => setDark(d => !d)}
          style={{ fontSize: 18, color: 'var(--color-text-muted)', cursor: 'pointer', flexShrink: 0 }}
          title="ダークモード"
        >
          {dark ? '☀️' : '🌙'}
        </button>
      </div>
    </header>
  )
}
