import { Send, Trash2 } from 'lucide-react'
import { useState } from 'react'
import { useApp } from '../../hooks/useApp'
import { Avatar } from '../common/UI'

export function CommentSection({ post }) {
  const { profile, addComment, deleteComment } = useApp()
  const [text, setText] = useState('')
  const submit = (event) => {
    event.preventDefault()
    if (!text.trim()) return
    addComment(post.id, text.trim())
    setText('')
  }
  return <div className="comments-area">
    {post.comments.map((comment) => <div className="comment-row" key={comment.id}><Avatar src={comment.user.avatar} name={comment.user.name} size="xs" /><div className="comment-content"><p><strong>{comment.user.name}</strong> {comment.text}</p><small>Just now</small></div>{comment.user.username === profile.username && <button className="icon-button comment-delete" onClick={() => deleteComment(post.id, comment.id)} title="Delete comment"><Trash2 size={14} /></button>}</div>)}
    <form className="comment-form" onSubmit={submit}><Avatar src={profile.avatar} name={profile.name} size="xs" /><input value={text} onChange={(event) => setText(event.target.value)} placeholder="Write a comment..." aria-label="Write a comment" /><button type="submit" disabled={!text.trim()} aria-label="Send comment"><Send size={16} /></button></form>
  </div>
}
