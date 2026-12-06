import { useState } from 'react'
import { Bookmark, Heart, MessageCircle, MoreHorizontal, Send } from 'lucide-react'
import { useApp } from '../../hooks/useApp'
import { Avatar } from '../common/UI'
import { CommentSection } from './CommentSection'

export function PostCard({ post }) {
  const { profile, toggleLike, toggleSaved, savedIds, removePost } = useApp()
  const [commentsOpen, setCommentsOpen] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const saved = savedIds.includes(post.id)
  const share = async () => {
    try {
      if (navigator.share) await navigator.share({ title: `Post by ${post.user.name}`, text: post.text, url: window.location.href })
      else if (navigator.clipboard) { await navigator.clipboard.writeText(`${post.text} — ${window.location.href}`); window.alert('Post link copied to clipboard.') }
      else window.alert('Sharing is not supported in this browser.')
    } catch (error) {
      if (error.name !== 'AbortError') window.alert('Could not share this post right now.')
    }
  }
  return <article className="post-card">
    <header className="post-header"><Avatar src={post.user.avatar} name={post.user.name} size="md" /><div className="post-author"><strong>{post.user.name}<span className="verified">✓</span></strong><small>@{post.user.username} <span>·</span> {post.time}</small></div><div className="post-menu-wrap"><button className="icon-button" aria-label="Post options" onClick={() => setMenuOpen((open) => !open)}><MoreHorizontal size={20} /></button>{menuOpen && <div className="post-menu"><button onClick={() => { navigator.clipboard?.writeText(window.location.href); setMenuOpen(false); window.alert('Post link copied.') }}>Copy link</button>{post.user.username === profile.username && <button className="danger-text" onClick={() => removePost(post.id)}>Delete post</button>}</div>}</div></header>
    <p className="post-text">{post.text}</p>
    {post.image && <img className="post-image" src={post.image} alt="Shared by the community" loading="lazy" />}
    {post.tags?.length > 0 && <div className="post-tags">{post.tags.map((tag) => <span key={tag}>#{tag.replaceAll(' ', '')}</span>)}</div>}
    <div className="post-stats"><span>{post.likes.toLocaleString()} appreciations</span><button onClick={() => setCommentsOpen((open) => !open)}>{post.comments.length} comments</button></div>
    <div className="post-actions">
      <button className={post.liked ? 'is-liked' : ''} onClick={() => toggleLike(post.id)} aria-label={post.liked ? 'Unlike post' : 'Like post'}><Heart size={18} fill={post.liked ? 'currentColor' : 'none'} /><span>Appreciate</span></button>
      <button onClick={() => setCommentsOpen((open) => !open)}><MessageCircle size={18} /><span>Comment</span></button>
      <button onClick={share}><Send size={17} /><span>Share</span></button>
      <button className={`bookmark-action ${saved ? 'is-saved' : ''}`} onClick={() => toggleSaved(post.id)} aria-label={saved ? 'Remove bookmark' : 'Bookmark post'}><Bookmark size={18} fill={saved ? 'currentColor' : 'none'} /><span>{saved ? 'Saved' : 'Save'}</span></button>
    </div>
    {commentsOpen && <CommentSection post={post} />}
  </article>
}
