/* ==========================================
   Footer.jsx
   ========================================== */
import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer style={{
      background: 'var(--color-surface)',
      borderTop: '1px solid var(--color-border)',
      padding: '40px 0 24px',
    }}>
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 32, marginBottom: 32 }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10 }}>
              <svg width="28" height="28" viewBox="0 0 36 36" fill="none">
                <circle cx="18" cy="18" r="18" fill="#e1f5f4"/>
                <path d="M8 20 Q13 12 18 18 Q23 24 28 16" stroke="#1aada8" strokeWidth="2.5" strokeLinecap="round" fill="none"/>
              </svg>
              <span style={{ fontWeight: 800, fontSize: 16, color: 'var(--color-text)' }}>Sanarium Audio</span>
            </div>
            <p style={{ fontSize: 13, color: 'var(--color-text-muted)', lineHeight: 1.7 }}>
              音の水族館。<br />プロ・アマ問わず使える<br />無料の音素材サイトです。
            </p>
          </div>
          <div>
            <p style={{ fontWeight: 700, fontSize: 13, marginBottom: 12, color: 'var(--color-text)' }}>素材</p>
            {[
              ['効果音（SE）', '/category/se'],
              ['ジングル', '/category/jingle'],
              ['BGM', '/category/bgm'],
              ['すべて見る', '/search'],
            ].map(([label, to]) => (
              <Link key={to} to={to} style={{ display: 'block', fontSize: 13, color: 'var(--color-text-muted)', marginBottom: 8 }}>{label}</Link>
            ))}
          </div>
          <div>
            <p style={{ fontWeight: 700, fontSize: 13, marginBottom: 12, color: 'var(--color-text)' }}>サイト情報</p>
            {[
              ['利用規約', '/terms'],
              ['お問い合わせ', '/contact'],
              ['タグ一覧', '/tags'],
            ].map(([label, to]) => (
              <Link key={to} to={to} style={{ display: 'block', fontSize: 13, color: 'var(--color-text-muted)', marginBottom: 8 }}>{label}</Link>
            ))}
          </div>
        </div>
        <div style={{ borderTop: '1px solid var(--color-border)', paddingTop: 20, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <p style={{ fontSize: 13, color: 'var(--color-text-light)' }}>© 2024 Sanarium Audio. All rights reserved.</p>
          <div style={{ display: 'flex', gap: 4 }}>
            {['🐟', '🌊', '🐠'].map((e, i) => <span key={i} style={{ fontSize: 16, opacity: 0.5 }}>{e}</span>)}
          </div>
        </div>
      </div>
    </footer>
  )
}
