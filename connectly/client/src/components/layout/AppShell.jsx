import { useState } from 'react'
import { Outlet } from 'react-router-dom'
import { Plus } from 'lucide-react'
import { Sidebar } from './Sidebar'
import { RightSidebar } from '../common/RightSidebar'
import { CreatePost } from '../posts/CreatePost'

export function AppShell() {
  const [createOpen, setCreateOpen] = useState(false)
  return <div className="app-frame">
    <Sidebar onCreate={() => setCreateOpen(true)} />
    <main className="main-column"><Outlet /></main>
    <RightSidebar />
    <nav className="mobile-nav" aria-label="Mobile navigation">
      <a href="/home" aria-label="Home">⌂</a><a href="/explore" aria-label="Explore">⌕</a><button onClick={() => setCreateOpen(true)} aria-label="Create post"><Plus size={22} /></button><a href="/notifications" aria-label="Notifications">♡</a><a href="/profile" aria-label="Profile">◉</a>
    </nav>
    {createOpen && <CreatePost onClose={() => setCreateOpen(false)} />}
  </div>
}
