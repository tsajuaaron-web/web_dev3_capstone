import { useState } from 'react'
import { Eye, EyeOff, Search, X } from 'lucide-react'

export function Avatar({ src, name, size = 'md', ring = false }) {
  const initials = (name || 'C').split(' ').map((part) => part[0]).slice(0, 2).join('')
  return (
    <span className={`avatar avatar-${size} ${ring ? 'avatar-ring' : ''}`} role="img" aria-label={`${name || 'User'} profile`}>
      {src ? <img src={src} alt="" /> : <span>{initials}</span>}
    </span>
  )
}

export function Brand({ light = false }) {
  return <a className={`brand ${light ? 'brand-light' : ''}`} href="/" aria-label="Connectly home"><span className="brand-mark">c</span><span>connectly</span></a>
}

export function Button({ children, variant = 'primary', className = '', type = 'button', ...props }) {
  return <button type={type} className={`button button-${variant} ${className}`} {...props}>{children}</button>
}

export function SearchBar({ value, onChange, placeholder = 'Search anything...' }) {
  return <label className="search-box"><Search size={17} /><input value={value} onChange={(event) => onChange(event.target.value)} placeholder={placeholder} aria-label={placeholder} />{value && <button type="button" onClick={() => onChange('')} aria-label="Clear search"><X size={15} /></button>}</label>
}

export function EmptyState({ icon: Icon = Search, title, text }) {
  return <div className="empty-state"><span className="empty-icon"><Icon size={22} /></span><h3>{title}</h3><p>{text}</p></div>
}

export function Modal({ title, children, onClose }) {
  return <div className="modal-backdrop" role="presentation" onMouseDown={(event) => event.target === event.currentTarget && onClose()}><section className="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title"><header><h2 id="modal-title">{title}</h2><button className="icon-button" onClick={onClose} aria-label="Close dialog"><X size={19} /></button></header>{children}</section></div>
}

export function PasswordField({ label, value, onChange, autoComplete }) {
  const [visible, setVisible] = useState(false)
  return <label className="form-field"><span>{label}</span><div className="password-input"><input type={visible ? 'text' : 'password'} value={value} onChange={onChange} autoComplete={autoComplete} required minLength={8} /><button type="button" onClick={() => setVisible((show) => !show)} aria-label={visible ? 'Hide password' : 'Show password'}>{visible ? <EyeOff size={17} /> : <Eye size={17} />}</button></div></label>
}
