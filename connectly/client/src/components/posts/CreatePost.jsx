import { ImagePlus, Smile, X } from 'lucide-react'
import { useState } from 'react'
import { useApp } from '../../hooks/useApp'
import { Avatar, Button, Modal } from '../common/UI'

export function CreatePost({ compact = false, onClose }) {
  const { profile, addPost } = useApp()
  const [text, setText] = useState('')
  const publish = (event) => {
    event.preventDefault()
    if (!text.trim()) return
    addPost(text.trim())
    setText('')
    onClose?.()
  }
  const form = <form className={`create-post-form ${compact ? 'compact-form' : ''}`} onSubmit={publish}>
    <div className="composer-row"><Avatar src={profile.avatar} name={profile.name} size="md" /><textarea value={text} onChange={(event) => setText(event.target.value)} placeholder="What’s on your mind?" aria-label="Write a post" maxLength={500} required /></div>
    <div className="composer-footer"><div className="composer-tools"><button type="button" title="Add a photo" onClick={() => alert('Photo uploads will be available when the backend is connected.')}><ImagePlus size={18} /><span>Photo</span></button><button type="button" title="Add an emoji" onClick={() => setText((value) => `${value} ✨`)}><Smile size={18} /><span>Feeling</span></button><small>{text.length}/500</small></div><Button type="submit" disabled={!text.trim()}>Share post</Button></div>
  </form>
  return compact ? <div className="composer-card">{form}</div> : <Modal title="Create a post" onClose={onClose}><button className="modal-close-label" onClick={onClose}><X size={14} /> Close</button>{form}</Modal>
}
