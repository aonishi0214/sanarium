/* ==========================================
   AdminPage.jsx
   管理人専用アップロードページ
   R2へのアセットアップロードフォーム
   使いやすさ重視でシンプルデザイン
   ========================================== */
import { useState, useRef } from 'react'
import { R2_BASE_URL, CATEGORIES, POPULAR_TAGS } from '../data/config'

const ADMIN_PASSWORD = import.meta.env.VITE_ADMIN_PASSWORD || 'sanarium2024'

export default function AdminPage() {
  const [authed, setAuthed] = useState(false)
  const [pw, setPw] = useState('')
  const [pwErr, setPwErr] = useState(false)

  // アップロードフォームの状態
  const [form, setForm] = useState({
    title: '', category: 'se', description: '', tags: [],
  })
  const [tagInput, setTagInput] = useState('')
  const [mp3File, setMp3File] = useState(null)
  const [wavFile, setWavFile] = useState(null)
  const [uploading, setUploading] = useState(false)
  const [uploadResult, setUploadResult] = useState(null)
  const [error, setError] = useState(null)

  // アセット一覧（管理用）
  const [assetList, setAssetList] = useState([])
  const [listLoading, setListLoading] = useState(false)

  const mp3Ref = useRef()
  const wavRef = useRef()

  // ログイン
  const handleLogin = (e) => {
    e.preventDefault()
    if (pw === ADMIN_PASSWORD) {
      setAuthed(true)
      loadAssets()
    } else {
      setPwErr(true)
      setTimeout(() => setPwErr(false), 2000)
    }
  }

  // アセット一覧をロード
  const loadAssets = async () => {
    setListLoading(true)
    try {
      const res = await fetch(`${R2_BASE_URL}/assets.json`)
      if (res.ok) {
        const data = await res.json()
        setAssetList(data)
      }
    } catch { /* サンプルデータで代替 */ }
    setListLoading(false)
  }

  // タグ追加
  const addTag = (t) => {
    const tag = t.trim()
    if (tag && !form.tags.includes(tag)) {
      setForm(f => ({ ...f, tags: [...f.tags, tag] }))
    }
    setTagInput('')
  }

  // タグ削除
  const removeTag = (t) => {
    setForm(f => ({ ...f, tags: f.tags.filter(x => x !== t) }))
  }

  // アップロード処理
  // ※ 本番では Cloudflare Worker か Pages Function でR2への署名付きURLを発行する
  //   ここではFormDataをWorkerへPOSTする実装例を示す
  const handleUpload = async (e) => {
    e.preventDefault()
    if (!form.title) { setError('タイトルは必須です'); return }
    if (!form.category) { setError('カテゴリを選択してください'); return }
    if (!mp3File && !wavFile) { setError('MP3またはWAVファイルを選択してください'); return }

    setUploading(true)
    setError(null)
    setUploadResult(null)

    try {
      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`
      const slug = form.title.replace(/\s+/g, '-').replace(/[^\w\-]/g, '')

      // R2アップロード用のFormDataを構築
      // 本番: VITE_UPLOAD_WORKER_URL に Cloudflare Worker URLを設定
      const workerUrl = import.meta.env.VITE_UPLOAD_WORKER_URL

      if (!workerUrl) {
        // ワーカーURL未設定の場合はJSONを表示（手動でR2にアップロード用）
        const assetEntry = {
          id,
          title: form.title,
          category: form.category,
          description: form.description,
          tags: form.tags,
          duration: 0, // アップロード後に更新
          mp3_url: mp3File ? `${R2_BASE_URL}/sounds/${slug}.mp3` : null,
          wav_url: wavFile ? `${R2_BASE_URL}/sounds/${slug}.wav` : null,
          peaks: [],
          uploadedAt: new Date().toISOString().slice(0, 10),
        }
        setUploadResult({
          mode: 'manual',
          entry: assetEntry,
          mp3Name: mp3File ? `sounds/${slug}.mp3` : null,
          wavName: wavFile ? `sounds/${slug}.wav` : null,
        })
        return
      }

      // Workerへアップロード
      const fd = new FormData()
      fd.append('id', id)
      fd.append('title', form.title)
      fd.append('category', form.category)
      fd.append('description', form.description)
      fd.append('tags', JSON.stringify(form.tags))
      if (mp3File) fd.append('mp3', mp3File, `${slug}.mp3`)
      if (wavFile) fd.append('wav', wavFile, `${slug}.wav`)

      const res = await fetch(workerUrl, { method: 'POST', body: fd })
      if (!res.ok) throw new Error(await res.text())
      const result = await res.json()
      setUploadResult({ mode: 'auto', ...result })

      // フォームリセット
      setForm({ title: '', category: 'se', description: '', tags: [] })
      setMp3File(null)
      setWavFile(null)
      if (mp3Ref.current) mp3Ref.current.value = ''
      if (wavRef.current) wavRef.current.value = ''
      await loadAssets()

    } catch (err) {
      setError(`アップロードエラー: ${err.message}`)
    } finally {
      setUploading(false)
    }
  }

  // =========== ログイン画面 ===========
  if (!authed) {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--color-bg)' }}>
        <div style={{ background: 'var(--color-surface)', borderRadius: 16, padding: '40px 48px', width: 360, boxShadow: '0 8px 32px rgba(0,0,0,0.1)' }}>
          <h1 style={{ fontSize: 22, fontWeight: 800, marginBottom: 8, color: 'var(--color-text)' }}>🔐 管理画面</h1>
          <p style={{ fontSize: 14, color: 'var(--color-text-muted)', marginBottom: 24 }}>Sanarium Audio 管理者専用</p>
          <form onSubmit={handleLogin}>
            <input
              type="password"
              value={pw}
              onChange={e => setPw(e.target.value)}
              placeholder="パスワードを入力"
              style={{
                width: '100%', padding: '12px 16px', marginBottom: 12,
                border: `1px solid ${pwErr ? '#e05a5a' : 'var(--color-border)'}`,
                borderRadius: 10, fontSize: 15, outline: 'none',
                background: 'var(--color-surface-alt)', color: 'var(--color-text)',
                boxSizing: 'border-box',
                transition: 'border-color 0.2s',
              }}
              autoFocus
            />
            {pwErr && <p style={{ color: '#e05a5a', fontSize: 13, marginBottom: 10 }}>パスワードが違います</p>}
            <button
              type="submit"
              style={{
                width: '100%', padding: '12px', background: 'var(--color-primary)',
                color: '#fff', border: 'none', borderRadius: 10,
                fontWeight: 700, fontSize: 15, cursor: 'pointer',
              }}
            >ログイン</button>
          </form>
          <p style={{ marginTop: 16, fontSize: 12, color: 'var(--color-text-light)', textAlign: 'center' }}>
            パスワードは .env の VITE_ADMIN_PASSWORD で設定
          </p>
        </div>
      </div>
    )
  }

  // =========== 管理画面 ===========
  return (
    <div style={{ maxWidth: 900, margin: '0 auto', padding: '32px 24px 80px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 32 }}>
        <h1 style={{ fontSize: 22, fontWeight: 800, color: 'var(--color-text)' }}>🎛 Sanarium Audio 管理画面</h1>
        <span style={{ fontSize: 13, color: 'var(--color-primary)', background: 'var(--color-primary-light)', padding: '4px 12px', borderRadius: 99 }}>
          管理者ログイン中
        </span>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>
        {/* ============ アップロードフォーム ============ */}
        <div style={{ gridColumn: '1/-1' }}>
          <div style={{
            background: 'var(--color-surface)',
            border: '1px solid var(--color-border)',
            borderRadius: 16, padding: '28px 28px',
          }}>
            <h2 style={{ fontSize: 18, fontWeight: 800, marginBottom: 24, color: 'var(--color-text)' }}>
              ➕ 新しい素材をアップロード
            </h2>

            <form onSubmit={handleUpload} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
              {/* タイトル */}
              <div style={{ gridColumn: '1/-1' }}>
                <label style={labelStyle}>タイトル *</label>
                <input
                  value={form.title}
                  onChange={e => setForm(f => ({ ...f, title: e.target.value }))}
                  placeholder="例：ドアを開ける01"
                  style={inputStyle}
                  required
                />
              </div>

              {/* カテゴリ */}
              <div>
                <label style={labelStyle}>カテゴリ *</label>
                <select
                  value={form.category}
                  onChange={e => setForm(f => ({ ...f, category: e.target.value }))}
                  style={{ ...inputStyle, cursor: 'pointer' }}
                >
                  {CATEGORIES.map(c => (
                    <option key={c.id} value={c.id}>{c.icon} {c.label}</option>
                  ))}
                </select>
              </div>

              {/* 説明 */}
              <div>
                <label style={labelStyle}>説明</label>
                <input
                  value={form.description}
                  onChange={e => setForm(f => ({ ...f, description: e.target.value }))}
                  placeholder="例：木製ドアをゆっくり開ける音"
                  style={inputStyle}
                />
              </div>

              {/* タグ */}
              <div style={{ gridColumn: '1/-1' }}>
                <label style={labelStyle}>タグ</label>
                <div style={{ display: 'flex', gap: 8, marginBottom: 8, flexWrap: 'wrap' }}>
                  {form.tags.map(t => (
                    <span key={t} style={{
                      background: 'var(--color-primary-light)', color: 'var(--color-primary)',
                      padding: '4px 10px', borderRadius: 99, fontSize: 13,
                      display: 'flex', alignItems: 'center', gap: 4,
                    }}>
                      {t}
                      <button type="button" onClick={() => removeTag(t)} style={{ cursor: 'pointer', color: 'inherit', fontSize: 14 }}>×</button>
                    </span>
                  ))}
                </div>
                {/* よく使うタグ */}
                <div style={{ display: 'flex', gap: 5, flexWrap: 'wrap', marginBottom: 8 }}>
                  {POPULAR_TAGS.filter(t => !form.tags.includes(t)).slice(0, 10).map(t => (
                    <button
                      key={t} type="button" onClick={() => addTag(t)}
                      style={{
                        fontSize: 12, padding: '3px 8px', border: '1px dashed var(--color-border)',
                        borderRadius: 99, cursor: 'pointer', color: 'var(--color-text-muted)',
                        background: 'transparent',
                      }}
                    >+ {t}</button>
                  ))}
                </div>
                <div style={{ display: 'flex', gap: 8 }}>
                  <input
                    value={tagInput}
                    onChange={e => setTagInput(e.target.value)}
                    onKeyDown={e => { if (e.key === 'Enter') { e.preventDefault(); addTag(tagInput) } }}
                    placeholder="タグを入力してEnter"
                    style={{ ...inputStyle, flex: 1 }}
                  />
                  <button type="button" onClick={() => addTag(tagInput)} style={addBtnStyle}>追加</button>
                </div>
              </div>

              {/* ファイル選択 */}
              <div>
                <label style={labelStyle}>MP3ファイル</label>
                <div
                  style={{
                    border: `2px dashed ${mp3File ? 'var(--color-primary)' : 'var(--color-border)'}`,
                    borderRadius: 10, padding: '16px', textAlign: 'center',
                    cursor: 'pointer', transition: 'border-color 0.2s',
                    background: mp3File ? 'var(--color-primary-light)' : 'var(--color-surface-alt)',
                  }}
                  onClick={() => mp3Ref.current?.click()}
                  onDragOver={e => e.preventDefault()}
                  onDrop={e => { e.preventDefault(); const f = e.dataTransfer.files[0]; if (f?.name.endsWith('.mp3')) setMp3File(f) }}
                >
                  {mp3File
                    ? <><p style={{ fontWeight: 700, color: 'var(--color-primary)', fontSize: 13 }}>✓ {mp3File.name}</p><p style={{ fontSize: 12, color: 'var(--color-text-muted)' }}>{(mp3File.size / 1024 / 1024).toFixed(2)} MB</p></>
                    : <><p style={{ color: 'var(--color-text-muted)', fontSize: 14 }}>🎵 MP3をドロップ</p><p style={{ fontSize: 12, color: 'var(--color-text-light)' }}>またはクリックして選択</p></>
                  }
                  <input ref={mp3Ref} type="file" accept=".mp3,audio/mpeg" onChange={e => setMp3File(e.target.files[0])} style={{ display: 'none' }} />
                </div>
              </div>

              <div>
                <label style={labelStyle}>WAVファイル</label>
                <div
                  style={{
                    border: `2px dashed ${wavFile ? 'var(--color-primary)' : 'var(--color-border)'}`,
                    borderRadius: 10, padding: '16px', textAlign: 'center',
                    cursor: 'pointer', transition: 'border-color 0.2s',
                    background: wavFile ? 'var(--color-primary-light)' : 'var(--color-surface-alt)',
                  }}
                  onClick={() => wavRef.current?.click()}
                  onDragOver={e => e.preventDefault()}
                  onDrop={e => { e.preventDefault(); const f = e.dataTransfer.files[0]; if (f?.name.endsWith('.wav')) setWavFile(f) }}
                >
                  {wavFile
                    ? <><p style={{ fontWeight: 700, color: 'var(--color-primary)', fontSize: 13 }}>✓ {wavFile.name}</p><p style={{ fontSize: 12, color: 'var(--color-text-muted)' }}>{(wavFile.size / 1024 / 1024).toFixed(2)} MB</p></>
                    : <><p style={{ color: 'var(--color-text-muted)', fontSize: 14 }}>🎧 WAVをドロップ</p><p style={{ fontSize: 12, color: 'var(--color-text-light)' }}>またはクリックして選択</p></>
                  }
                  <input ref={wavRef} type="file" accept=".wav,audio/wav" onChange={e => setWavFile(e.target.files[0])} style={{ display: 'none' }} />
                </div>
              </div>

              {/* エラー */}
              {error && (
                <div style={{ gridColumn: '1/-1', background: '#fee', border: '1px solid #f9a', borderRadius: 10, padding: '12px 16px', color: '#c00', fontSize: 13 }}>
                  {error}
                </div>
              )}

              {/* アップロード結果 */}
              {uploadResult && (
                <div style={{ gridColumn: '1/-1', background: 'var(--color-primary-light)', border: '1px solid var(--color-primary)', borderRadius: 10, padding: '16px' }}>
                  {uploadResult.mode === 'manual' ? (
                    <>
                      <p style={{ fontWeight: 700, color: 'var(--color-primary)', marginBottom: 8 }}>
                        ✅ assets.jsonへの追記データを生成しました
                      </p>
                      <p style={{ fontSize: 12, color: 'var(--color-text-muted)', marginBottom: 8 }}>
                        以下のJSONをassets.jsonの配列に追加し、<br/>
                        MP3/WAVファイルをR2の <code>sounds/</code> フォルダにアップロードしてください。
                      </p>
                      {uploadResult.mp3Name && <p style={{ fontSize: 12, color: 'var(--color-primary-dark)' }}>📁 MP3: <code>{uploadResult.mp3Name}</code></p>}
                      {uploadResult.wavName && <p style={{ fontSize: 12, color: 'var(--color-primary-dark)', marginBottom: 8 }}>📁 WAV: <code>{uploadResult.wavName}</code></p>}
                      <textarea
                        readOnly
                        value={JSON.stringify(uploadResult.entry, null, 2)}
                        style={{
                          width: '100%', height: 200, fontFamily: 'monospace', fontSize: 12,
                          background: '#fff', border: '1px solid var(--color-border)',
                          borderRadius: 8, padding: 10, color: '#1a3a3a', resize: 'vertical',
                          boxSizing: 'border-box',
                        }}
                      />
                      <button
                        type="button"
                        onClick={() => navigator.clipboard.writeText(JSON.stringify(uploadResult.entry, null, 2))}
                        style={{ ...addBtnStyle, marginTop: 8 }}
                      >📋 JSONをコピー</button>
                    </>
                  ) : (
                    <p style={{ fontWeight: 700, color: 'var(--color-primary)' }}>
                      ✅ アップロード完了！
                    </p>
                  )}
                </div>
              )}

              {/* 送信ボタン */}
              <div style={{ gridColumn: '1/-1' }}>
                <button
                  type="submit"
                  disabled={uploading}
                  style={{
                    width: '100%', padding: '14px',
                    background: uploading ? 'var(--color-text-light)' : 'var(--color-primary)',
                    color: '#fff', border: 'none', borderRadius: 12,
                    fontWeight: 800, fontSize: 16, cursor: uploading ? 'not-allowed' : 'pointer',
                    transition: 'background 0.2s',
                  }}
                >
                  {uploading ? '⏳ アップロード中…' : '⬆ 素材をアップロード'}
                </button>
                {!import.meta.env.VITE_UPLOAD_WORKER_URL && (
                  <p style={{ fontSize: 12, color: 'var(--color-text-muted)', marginTop: 8, textAlign: 'center' }}>
                    ⚠ VITE_UPLOAD_WORKER_URL未設定のため、手動アップロードモードで動作します
                  </p>
                )}
              </div>
            </form>
          </div>
        </div>

        {/* ============ 現在の素材一覧 ============ */}
        <div style={{ gridColumn: '1/-1' }}>
          <div style={{
            background: 'var(--color-surface)',
            border: '1px solid var(--color-border)',
            borderRadius: 16, padding: '24px 28px',
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
              <h2 style={{ fontSize: 18, fontWeight: 800, color: 'var(--color-text)' }}>
                📋 登録済み素材（{assetList.length}件）
              </h2>
              <button onClick={loadAssets} style={{ ...addBtnStyle }}>🔄 更新</button>
            </div>

            {listLoading ? (
              <p style={{ color: 'var(--color-text-muted)', fontSize: 14 }}>読み込み中...</p>
            ) : assetList.length === 0 ? (
              <p style={{ color: 'var(--color-text-muted)', fontSize: 14 }}>
                素材がありません。R2にassets.jsonを配置してください。
              </p>
            ) : (
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 14 }}>
                <thead>
                  <tr style={{ borderBottom: '1px solid var(--color-border)' }}>
                    {['タイトル', 'カテゴリ', 'タグ', '時間', 'アップロード日'].map(h => (
                      <th key={h} style={{ textAlign: 'left', padding: '8px 12px', color: 'var(--color-text-muted)', fontWeight: 600, fontSize: 13 }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {assetList.map(a => {
                    const cat = CATEGORIES.find(c => c.id === a.category)
                    const dur = a.duration ? `${Math.floor(a.duration/60)}:${String(a.duration%60).padStart(2,'0')}` : '—'
                    return (
                      <tr key={a.id} style={{ borderBottom: '1px solid var(--color-border)' }}
                        onMouseEnter={e => e.currentTarget.style.background = 'var(--color-surface-alt)'}
                        onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                      >
                        <td style={{ padding: '10px 12px', fontWeight: 600, color: 'var(--color-text)' }}>{a.title}</td>
                        <td style={{ padding: '10px 12px', color: 'var(--color-text-muted)' }}>{cat?.label || a.category}</td>
                        <td style={{ padding: '10px 12px' }}>
                          <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap' }}>
                            {a.tags?.slice(0, 3).map(t => (
                              <span key={t} className="tag" style={{ fontSize: 11 }}>{t}</span>
                            ))}
                          </div>
                        </td>
                        <td style={{ padding: '10px 12px', color: 'var(--color-text-muted)' }}>{dur}</td>
                        <td style={{ padding: '10px 12px', color: 'var(--color-text-light)', fontSize: 13 }}>{a.uploadedAt || '—'}</td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

const labelStyle = {
  display: 'block', fontSize: 13, fontWeight: 600,
  color: 'var(--color-text-muted)', marginBottom: 6,
}
const inputStyle = {
  width: '100%', padding: '10px 14px',
  border: '1px solid var(--color-border)', borderRadius: 10,
  fontSize: 14, outline: 'none',
  background: 'var(--color-surface-alt)', color: 'var(--color-text)',
  boxSizing: 'border-box', transition: 'border-color 0.2s',
}
const addBtnStyle = {
  padding: '8px 16px', background: 'var(--color-primary-light)',
  color: 'var(--color-primary)', border: 'none', borderRadius: 8,
  fontWeight: 700, fontSize: 13, cursor: 'pointer',
}
