/* ==========================================
   useR2Assets.js
   R2のassets.jsonからアセットを取得するフック
   開発環境ではSAMPLE_ASSETSにフォールバック
   ========================================== */
import { useState, useEffect, useCallback } from 'react'
import { ASSETS_MANIFEST_URL, SAMPLE_ASSETS } from '../data/config'

export function useR2Assets() {
  const [assets, setAssets] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const fetchAssets = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const res = await fetch(ASSETS_MANIFEST_URL)
      if (!res.ok) throw new Error('manifest not found')
      const data = await res.json()
      setAssets(data)
    } catch (e) {
      // 開発環境やR2未設定時はサンプルデータを使用
      console.warn('R2 manifest fetch failed, using sample data:', e.message)
      setAssets(SAMPLE_ASSETS)
      setError(null)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchAssets()
  }, [fetchAssets])

  // カテゴリでフィルタ
  const getByCategory = useCallback((categoryId) => {
    if (!categoryId || categoryId === 'all') return assets
    return assets.filter(a => a.category === categoryId)
  }, [assets])

  // タグでフィルタ
  const getByTag = useCallback((tag) => {
    if (!tag) return assets
    return assets.filter(a => a.tags?.includes(tag))
  }, [assets])

  // テキスト検索
  const search = useCallback((query) => {
    if (!query) return assets
    const q = query.toLowerCase()
    return assets.filter(a =>
      a.title?.toLowerCase().includes(q) ||
      a.description?.toLowerCase().includes(q) ||
      a.tags?.some(t => t.toLowerCase().includes(q))
    )
  }, [assets])

  return {
    assets,
    loading,
    error,
    refetch: fetchAssets,
    getByCategory,
    getByTag,
    search,
  }
}
