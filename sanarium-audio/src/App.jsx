/* ==========================================
   App.jsx
   ルーティング + グローバル状態管理
   ========================================== */
import { Routes, Route, useLocation } from 'react-router-dom'
import { usePlayer } from './hooks/usePlayer'
import { useR2Assets } from './hooks/useR2Assets'
import Header from './components/Header'
import Footer from './components/Footer'
import FloatingPlayer from './components/FloatingPlayer'
import HomePage from './pages/HomePage'
import SearchPage from './pages/SearchPage'
import CategoryPage from './pages/CategoryPage'
import AdminPage from './pages/AdminPage'
import { TermsPage, ContactPage, TagsPage } from './pages/StaticPages'

export default function App() {
  const player = usePlayer()
  const { assets, loading } = useR2Assets()
  const location = useLocation()

  const isAdmin = location.pathname === '/admin'

  return (
    <>
      {!isAdmin && <Header />}

      <Routes>
        <Route path="/" element={<HomePage assets={assets} loading={loading} player={player} />} />
        <Route path="/search" element={<SearchPage assets={assets} loading={loading} player={player} />} />
        <Route path="/category" element={<CategoryPage assets={assets} loading={loading} player={player} />} />
        <Route path="/category/:categoryId" element={<CategoryPage assets={assets} loading={loading} player={player} />} />
        <Route path="/tags" element={<TagsPage assets={assets} />} />
        <Route path="/terms" element={<TermsPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/admin" element={<AdminPage />} />
      </Routes>

      {!isAdmin && <Footer />}

      {/* フローティングプレイヤー */}
      {!isAdmin && (
        <FloatingPlayer
          currentTrack={player.currentTrack}
          isPlaying={player.isPlaying}
          currentTime={player.currentTime}
          duration={player.duration}
          volume={player.volume}
          playlist={player.playlist}
          onToggle={player.togglePlay}
          onSeek={player.seek}
          onVolume={player.setVolume}
          onNext={player.nextTrack}
          onPrev={player.prevTrack}
          onClear={player.clearPlaylist}
          onRemove={player.removeFromPlaylist}
        />
      )}
    </>
  )
}
