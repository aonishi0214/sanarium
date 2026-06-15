/* ==========================================
   StaticPages.jsx
   利用規約・お問い合わせ・タグ一覧ページ
   ========================================== */
import { useNavigate } from 'react-router-dom'
import { POPULAR_TAGS } from '../data/config'

export function TermsPage() {
  return (
    <div className="container" style={{ paddingTop: 48, paddingBottom: 80, maxWidth: 720 }}>
      <h1 style={{ fontSize: 26, fontWeight: 800, marginBottom: 8, color: 'var(--color-text)' }}>利用規約</h1>
      <p style={{ color: 'var(--color-text-muted)', marginBottom: 32, fontSize: 14 }}>最終更新: 2024年1月</p>

      {[
        ['1. 著作権について', 'Sanarium Audioに掲載されているすべての音素材の著作権は、当サイト管理人に帰属します。'],
        ['2. 利用条件', '当サイトの音素材は、個人・商用を問わず無料でご利用いただけます。クレジット表記は不要です。'],
        ['3. 禁止事項', '以下の行為は禁止します：素材そのものの再配布・販売、素材を使って他のフリー素材サイトを作成すること、法律に違反するコンテンツへの使用。'],
        ['4. 免責事項', '当サイトの素材を使用したことによるいかなる損害についても、管理人は責任を負いません。'],
        ['5. 規約の変更', '本規約は予告なく変更される場合があります。'],
      ].map(([title, body]) => (
        <div key={title} style={{ marginBottom: 28 }}>
          <h2 style={{ fontSize: 17, fontWeight: 700, marginBottom: 8, color: 'var(--color-text)' }}>{title}</h2>
          <p style={{ fontSize: 15, color: 'var(--color-text-muted)', lineHeight: 1.8 }}>{body}</p>
        </div>
      ))}
    </div>
  )
}

export function ContactPage() {
  return (
    <div className="container" style={{ paddingTop: 48, paddingBottom: 80, maxWidth: 560 }}>
      <h1 style={{ fontSize: 26, fontWeight: 800, marginBottom: 8, color: 'var(--color-text)' }}>お問い合わせ</h1>
      <p style={{ color: 'var(--color-text-muted)', marginBottom: 32, fontSize: 14 }}>ご意見・ご要望・素材のリクエストなど、お気軽にどうぞ。</p>

      <div style={{ background: 'var(--color-surface)', border: '1px solid var(--color-border)', borderRadius: 16, padding: '32px' }}>
        {[
          ['お名前', 'text', 'お名前'],
          ['メールアドレス', 'email', 'your@email.com'],
        ].map(([label, type, placeholder]) => (
          <div key={label} style={{ marginBottom: 18 }}>
            <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: 'var(--color-text-muted)', marginBottom: 6 }}>{label}</label>
            <input type={type} placeholder={placeholder} style={{
              width: '100%', padding: '11px 14px', border: '1px solid var(--color-border)',
              borderRadius: 10, fontSize: 14, outline: 'none', background: 'var(--color-surface-alt)',
              color: 'var(--color-text)', boxSizing: 'border-box',
            }} />
          </div>
        ))}
        <div style={{ marginBottom: 24 }}>
          <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: 'var(--color-text-muted)', marginBottom: 6 }}>メッセージ</label>
          <textarea placeholder="お問い合わせ内容を入力してください" rows={5} style={{
            width: '100%', padding: '11px 14px', border: '1px solid var(--color-border)',
            borderRadius: 10, fontSize: 14, outline: 'none', background: 'var(--color-surface-alt)',
            color: 'var(--color-text)', boxSizing: 'border-box', resize: 'vertical', fontFamily: 'var(--font)',
          }} />
        </div>
        <button style={{
          width: '100%', padding: '14px', background: 'var(--color-primary)', color: '#fff',
          border: 'none', borderRadius: 12, fontWeight: 800, fontSize: 16, cursor: 'pointer',
        }}>送信する</button>
      </div>
    </div>
  )
}

export function TagsPage({ assets }) {
  const navigate = useNavigate()

  // タグの出現回数を集計
  const tagCounts = {}
  assets.forEach(a => a.tags?.forEach(t => { tagCounts[t] = (tagCounts[t] || 0) + 1 }))
  const sorted = Object.entries(tagCounts).sort((a, b) => b[1] - a[1])

  return (
    <div className="container" style={{ paddingTop: 48, paddingBottom: 80 }}>
      <h1 style={{ fontSize: 26, fontWeight: 800, marginBottom: 8, color: 'var(--color-text)' }}>タグ一覧</h1>
      <p style={{ color: 'var(--color-text-muted)', marginBottom: 32, fontSize: 14 }}>タグから音素材を探せます</p>

      <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
        {(sorted.length > 0 ? sorted : POPULAR_TAGS.map(t => [t, 0])).map(([tag, count]) => (
          <button
            key={tag}
            className="tag"
            onClick={() => navigate(`/search?tag=${encodeURIComponent(tag)}`)}
            style={{ cursor: 'pointer', border: 'none', fontSize: 14, padding: '6px 14px' }}
          >
            {tag} {count > 0 && <span style={{ opacity: 0.7, fontSize: 11 }}>({count})</span>}
          </button>
        ))}
      </div>
    </div>
  )
}
