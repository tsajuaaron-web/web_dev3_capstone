import { Bookmark, Compass, Home, LogOut, MessageCircle, Settings, Users, Bell, ShieldCheck } from 'lucide-react'
import { NavLink, useNavigate } from 'react-router-dom'
import { useApp } from '../../hooks/useApp'
import { Avatar, Brand, Button } from '../common/UI'

const links = [
  { to: '/home', label: 'Home', icon: Home },
  { to: '/explore', label: 'Explore', icon: Compass },
  { to: '/communities', label: 'Communities', icon: Users },
  { to: '/notifications', label: 'Notifications', icon: Bell, badge: true },
  { to: '/bookmarks', label: 'Bookmarks', icon: Bookmark },
  { to: '/messages', label: 'Messages', icon: MessageCircle },
]

export function Sidebar({ onCreate }) {
  const { profile, notices, logout } = useApp()
  const navigate = useNavigate()
  const unread = notices.filter((item) => !item.read).length
  const doLogout = () => {
    logout()
    navigate('/')
  }
  return (
    <aside className="sidebar">
      <Brand />
      <Button className="sidebar-create" onClick={onCreate}><span>＋</span> Create post</Button>
      <nav className="side-nav" aria-label="Main navigation">
        {links.map(({ to, label, icon: Icon, badge }) => (
          <NavLink key={to} to={to} className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
            <Icon size={19} strokeWidth={1.8} /><span>{label}</span>{badge && unread > 0 && <b className="nav-badge">{unread}</b>}
          </NavLink>
        ))}
        <div className="nav-divider" />
        <NavLink to="/profile" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}><Avatar src={profile.avatar} name={profile.name} size="xs" /><span>My profile</span></NavLink>
        <NavLink to="/settings" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}><Settings size={19} strokeWidth={1.8} /><span>Settings</span></NavLink>
        <NavLink to="/admin" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}><ShieldCheck size={19} strokeWidth={1.8} /><span>Admin</span></NavLink>
      </nav>
      <div className="sidebar-bottom">
        <div className="profile-mini">
          <button type="button" className="profile-mini-user" onClick={() => navigate('/profile')}>
          <Avatar src={profile.avatar} name={profile.name} size="sm" />
          <span className="profile-mini-copy"><strong>{profile.name}</strong><small>@{profile.username}</small></span>
          </button>
          <button type="button" className="icon-button logout-button" onClick={doLogout} aria-label="Log out"><LogOut size={17} /></button>
        </div>
      </div>
    </aside>
  )
}
